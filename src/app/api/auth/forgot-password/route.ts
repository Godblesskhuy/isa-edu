import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/resend";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Имейл шаардлагатай." }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      // Don't reveal whether email exists for security
      return NextResponse.json({ success: true, message: "Линк илгээгдлээ." });
    }

    // Generate reset token
    const resetToken = Buffer.from(`${user.id}:${Date.now()}`).toString("base64url");
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes

    // In production: save token to DB (PasswordResetToken model)
    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${resetToken}`;

    // TODO: Send email via Resend
    console.log(`🔑 Password reset link for ${email}: ${resetUrl}`);

    return NextResponse.json({
      success: true,
      message: "Нууц үг сэргээх линк илгээгдлээ.",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json({ error: "Системийн алдаа." }, { status: 500 });
  }
}
