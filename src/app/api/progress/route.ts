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

    const { lessonId, watchedSeconds } = await req.json();

    if (!lessonId) {
      return NextResponse.json({ error: "lessonId шаардлагатай." }, { status: 400 });
    }

    const userId = session.user.id;

    // Upsert progress
    const progress = await prisma.lessonProgress.upsert({
      where: { userId_lessonId: { userId, lessonId } },
      create: {
        userId,
        lessonId,
        watchedSeconds: watchedSeconds || 0,
        completed: false,
      },
      update: {
        watchedSeconds,
      },
    });

    // Check if 90%+ watched → auto-complete
    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      select: { duration: true },
    });

    if (lesson && watchedSeconds && watchedSeconds >= lesson.duration * 0.9) {
      await prisma.lessonProgress.update({
        where: { userId_lessonId: { userId, lessonId } },
        data: { completed: true, completedAt: new Date() },
      });
    }

    // Update course-level progress
    const course = await prisma.module.findFirst({
      where: {
        lessons: { some: { id: lessonId } },
      },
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
    });

    if (course) {
      const courseId = course.courseId;
      const totalLessons = course.course.modules.reduce(
        (acc, m) => acc + m.lessons.length,
        0
      );

      const completedCount = await prisma.lessonProgress.count({
        where: {
          userId,
          lesson: {
            module: { courseId },
          },
          completed: true,
        },
      });

      const enrollment = await prisma.enrollment.findUnique({
        where: { userId_courseId: { userId, courseId } },
      });

      if (enrollment) {
        const progressPercent = totalLessons > 0 ? (completedCount / totalLessons) * 100 : 0;
        await prisma.enrollment.update({
          where: { userId_courseId: { userId, courseId } },
          data: {
            progress: progressPercent,
            completedAt: progressPercent >= 100 ? new Date() : null,
          },
        });
      }
    }

    return NextResponse.json({ success: true, data: progress });
  } catch (error) {
    console.error("Progress error:", error);
    return NextResponse.json({ error: "Системийн алдаа." }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Нэвтрэх шаардлагатай." }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const lessonId = searchParams.get("lessonId");
    const courseId = searchParams.get("courseId");

    if (lessonId) {
      const progress = await prisma.lessonProgress.findUnique({
        where: { userId_lessonId: { userId: session.user.id, lessonId } },
      });
      return NextResponse.json({ success: true, data: progress });
    }

    if (courseId) {
      const lessonProgress = await prisma.lessonProgress.findMany({
        where: {
          userId: session.user.id,
          lesson: {
            module: { courseId },
          },
        },
      });
      return NextResponse.json({ success: true, data: lessonProgress });
    }

    return NextResponse.json({ error: "courseId эсвэл lessonId шаардлагатай." }, { status: 400 });
  } catch (error) {
    console.error("Progress GET error:", error);
    return NextResponse.json({ error: "Системийн алдаа." }, { status: 500 });
  }
}
