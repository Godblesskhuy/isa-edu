import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateCertNo } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Нэвтрэх шаардлагатай." }, { status: 401 });
    }

    const { courseId } = await req.json();

    if (!courseId) {
      return NextResponse.json({ error: "courseId шаардлагатай." }, { status: 400 });
    }

    const userId = session.user.id;

    // Check enrollment
    const enrollment = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });

    if (!enrollment || enrollment.progress < 100) {
      return NextResponse.json(
        { error: "Сургалтыг бүрэн дуусгаагүй байна." },
        { status: 400 }
      );
    }

    // Check if already has certificate
    const existing = await prisma.certificate.findFirst({
      where: { userId, courseId },
    });

    if (existing) {
      return NextResponse.json({
        success: true,
        data: existing,
        message: "Гэрчилгээ аль хэдийн үүсгэсэн байна.",
      });
    }

    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) {
      return NextResponse.json({ error: "Курс олдсонгүй." }, { status: 404 });
    }

    // Generate certificate
    const certificate = await prisma.certificate.create({
      data: {
        userId,
        courseId,
        courseName: course.title,
        certificateNo: generateCertNo(),
      },
    });

    return NextResponse.json({
      success: true,
      data: certificate,
    });
  } catch (error) {
    console.error("Certificate generate error:", error);
    return NextResponse.json({ error: "Системийн алдаа." }, { status: 500 });
  }
}
