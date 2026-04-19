import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const subscriberSchema = z.object({
  email: z.string().email("Зөв имейл оруулна уу."),
});

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    const parsed = subscriberSchema.safeParse({ email });
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors[0].message }, { status: 400 });
    }

    const existing = await prisma.subscriber.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({
        success: true,
        message: "Та аль хэдийн бүртгэлтэй байна.",
      });
    }

    await prisma.subscriber.create({ data: { email } });

    return NextResponse.json({
      success: true,
      message: "Амжилттай бүртгэгдлээ!",
    });
  } catch (error) {
    console.error("Subscriber error:", error);
    return NextResponse.json({ error: "Системийн алдаа." }, { status: 500 });
  }
}

export async function GET() {
  // Admin: list all subscribers
  const subscribers = await prisma.subscriber.findMany({
    where: { subscribed: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ success: true, data: subscribers });
}
