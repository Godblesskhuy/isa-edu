import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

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

    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) {
      return NextResponse.json({ error: "Курс олдсонгүй." }, { status: 404 });
    }

    // Check if already enrolled
    const existing = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId: session.user.id, courseId } },
    });

    if (existing) {
      return NextResponse.json({ success: true, data: existing, message: "Аль хэдийн бүртгэлтэй." });
    }

    // Free course: auto-enroll
    if (!course.isPaid || course.price === 0) {
      const enrollment = await prisma.enrollment.create({
        data: {
          userId: session.user.id,
          courseId,
          progress: 0,
        },
      });
      return NextResponse.json({ success: true, data: enrollment, autoEnrolled: true });
    }

    // Paid course: redirect to checkout
    return NextResponse.json({
      success: true,
      needsPayment: true,
      courseId,
      price: course.price,
    });
  } catch (error) {
    console.error("Enrollment error:", error);
    return NextResponse.json({ error: "Системийн алдаа." }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Нэвтрэх шаардлагатай." }, { status: 401 });
    }

    const enrollments = await prisma.enrollment.findMany({
      where: { userId: session.user.id },
      include: {
        course: {
          include: {
            modules: {
              include: {
                lessons: { select: { id: true } },
              },
            },
          },
        },
      },
      orderBy: { enrolledAt: "desc" },
    });

    return NextResponse.json({ success: true, data: enrollments });
  } catch (error) {
    console.error("Enrollments GET error:", error);
    return NextResponse.json({ error: "Системийн алдаа." }, { status: 500 });
  }
}
