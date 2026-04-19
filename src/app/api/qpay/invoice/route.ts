import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createQpayInvoice } from "@/lib/qpay";
import { generateOrderNo } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Нэвтрэх шаардлагатай." }, { status: 401 });
    }

    const {
      items, // [{ courseId, price }]
      couponCode,
      discountAmount,
      totalAmount,
    } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Сагс хоосон байна." }, { status: 400 });
    }

    const userId = session.user.id;
    const orderNo = generateOrderNo();

    // Create order
    const order = await prisma.order.create({
      data: {
        orderNo,
        userId,
        totalAmount,
        discountAmount: discountAmount || 0,
        couponCode,
        status: "PENDING",
        items: {
          create: items.map((item: any) => ({
            courseId: item.courseId,
            price: item.price,
          })),
        },
      },
      include: { items: { include: { course: true } } },
    });

    const user = await prisma.user.findUnique({ where: { id: userId } });

    // Create Qpay invoice
    const courseNames = order.items.map((i) => i.course.title).join(", ");
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const qpayResult = await createQpayInvoice({
      amount: totalAmount,
      invoice_id: orderNo,
      invoice_description: `ISA Сургалт: ${courseNames}`,
      callback_url: `${appUrl}/api/qpay/webhook`,
      customer_email: user?.email,
      customer_name: user?.name,
    });

    // Update order with Qpay info
    await prisma.order.update({
      where: { id: order.id },
      data: {
        qpayInvoiceId: qpayResult.invoiceId,
        qpayQrImage: qpayResult.qrImage,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        orderId: order.id,
        orderNo: order.orderNo,
        totalAmount,
        qrImage: qpayResult.qrImage,
        qrUrl: qpayResult.qrUrl,
        paymentUrl: qpayResult.paymentUrl,
      },
    });
  } catch (error: any) {
    console.error("Qpay invoice error:", error);
    return NextResponse.json(
      { error: error.message || "Төлбөрийн системд холбогдож чадсангүй." },
      { status: 500 }
    );
  }
}
