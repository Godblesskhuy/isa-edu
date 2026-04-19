import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { verifyQpayWebhook } from "@/lib/qpay";
import { sendEmail } from "@/lib/resend";
import { PaymentConfirmationEmail } from "@/emails/PaymentConfirmationEmail";

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();

    // Verify Qpay signature
    const signature = req.headers.get("x-qpay-signature") || "";
    if (!verifyQpayWebhook(payload, signature)) {
      return NextResponse.json({ error: "Signature verification failed." }, { status: 401 });
    }

    const { object_type, object_id, status } = payload;

    if (object_type === "payment" && status === "paid") {
      // Find order by invoice_id
      const order = await prisma.order.findFirst({
        where: { orderNo: object_id },
        include: { items: { include: { course: true } }, user: true },
      });

      if (order && order.status === "PENDING") {
        // Mark as paid
        await prisma.order.update({
          where: { id: order.id },
          data: {
            status: "PAID",
            paidAt: new Date(),
          },
        });

        // Enroll user in each course
        for (const item of order.items) {
          await prisma.enrollment.upsert({
            where: {
              userId_courseId: {
                userId: order.userId,
                courseId: item.courseId,
              },
            },
            create: {
              userId: order.userId,
              courseId: item.courseId,
              progress: 0,
            },
            update: {},
          });
        }

        // Update coupon usage
        if (order.couponCode) {
          const coupon = await prisma.coupon.findUnique({
            where: { code: order.couponCode },
          });
          if (coupon) {
            await prisma.coupon.update({
              where: { id: coupon.id },
              data: { usedCount: { increment: 1 } },
            });
          }
        }

        // TODO: Send confirmation email via Resend
        console.log(`✅ Order ${order.orderNo} paid. User ${order.userId} enrolled.`);

        // Send confirmation email
        try {
          await sendEmail({
            to: order.user.email,
            subject: `✅ Төлбөр амжилттай — ${order.orderNo}`,
            react: PaymentConfirmationEmail({
              name: order.user.name,
              orderNo: order.orderNo,
              courses: order.items.map((i) => i.course.title),
              totalAmount: order.totalAmount,
            }),
          });
        } catch (emailError) {
          console.error("Payment confirmation email failed:", emailError);
        }
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Qpay webhook error:", error);
    return NextResponse.json({ error: "Webhook processing failed." }, { status: 500 });
  }
}
