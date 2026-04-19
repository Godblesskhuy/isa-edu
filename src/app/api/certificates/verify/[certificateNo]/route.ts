import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { certificateNo: string } }
) {
  try {
    const certificate = await prisma.certificate.findUnique({
      where: { certificateNo: params.certificateNo },
      include: { user: { select: { name: true } }, course: { select: { title: true } } },
    });

    if (!certificate) {
      return NextResponse.json({ valid: false, message: "Гэрчилгээ олдсонгүй." }, { status: 404 });
    }

    return NextResponse.json({
      valid: true,
      data: {
        certificateNo: certificate.certificateNo,
        userName: certificate.user.name,
        courseName: certificate.courseName,
        issuedAt: certificate.issuedAt,
        verified: certificate.verified,
      },
    });
  } catch (error) {
    console.error("Certificate verify error:", error);
    return NextResponse.json({ error: "Системийн алдаа." }, { status: 500 });
  }
}
