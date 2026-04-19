import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/resend";
import { WelcomeEmail } from "@/emails/WelcomeEmail";

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Нэр, имейл, нууц үг шаардлагатай." },
        { status: 400 }
      );
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "Энэ имейл аль хэдийн бүртгэлтэй байна." },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: { name, email, phone, passwordHash },
    });

    // Send welcome email
    try {
      await sendEmail({
        to: email,
        subject: "ISA Academy — Таны бүртгэл амжилттай боллоо",
        react: WelcomeEmail({ name, email }),
      });
    } catch (emailError) {
      console.error("Welcome email failed:", emailError);
      // Don't fail registration if email fails
    }

    return NextResponse.json({ success: true, userId: user.id }, { status: 201 });
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { error: "Системийн алдаа гарлаа." },
      { status: 500 }
    );
  }
}
