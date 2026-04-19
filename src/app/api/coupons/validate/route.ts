import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { calculateDiscount } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const { code, courseId, totalAmount, participantCount } = await req.json();

    if (!code) {
      return NextResponse.json({ valid: false, message: "Купон код оруулна уу." }, { status: 400 });
    }

    const coupon = await prisma.coupon.findUnique({ where: { code } });

    if (!coupon) {
      return NextResponse.json({ valid: false, message: "Купон олдсонгүй." }, { status: 404 });
    }

    // Check expiry
    if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
      return NextResponse.json({ valid: false, message: "Купонны хугацаа дуссан байна." }, { status: 400 });
    }

    // Check usage limit
    if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) {
      return NextResponse.json({ valid: false, message: "Купон ашиглагдсан байна." }, { status: 400 });
    }

    // Check min users
    if (participantCount && participantCount < coupon.minUsers) {
      return NextResponse.json({
        valid: false,
        message: `${coupon.minUsers}-с дээш хүн суралцахад энэ купон хүчинтэй.`,
      }, { status: 400 });
    }

    // Check course-specific
    if (coupon.courseId && coupon.courseId !== courseId) {
      return NextResponse.json({ valid: false, message: "Энэ купон энэ сургалтад хүчинтэй биш." }, { status: 400 });
    }

    const discount = calculateDiscount(totalAmount, coupon.discountType, coupon.discountValue);
    const newTotal = Math.max(0, totalAmount - discount);

    return NextResponse.json({
      valid: true,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      discountAmount: discount,
      newTotal,
      message: coupon.discountType === "PERCENT"
        ? `${coupon.discountValue}% хямдрал хэрэглэгдлээ!`
        : `${(coupon.discountValue / 1000).toFixed(0)}₮ хямдрал хэрэглэгдлээ!`,
    });
  } catch (error) {
    console.error("Coupon validate error:", error);
    return NextResponse.json({ error: "Системийн алдаа." }, { status: 500 });
  }
}
