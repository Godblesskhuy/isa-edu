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

    const { quizId, answers } = await req.json(); // answers: { [questionId]: selectedIndex }

    if (!quizId || !answers) {
      return NextResponse.json({ error: "quizId болон хариултууд шаардлагатай." }, { status: 400 });
    }

    const quiz = await prisma.quiz.findUnique({
      where: { id: quizId },
      include: { questions: { orderBy: { orderIndex: "asc" } } },
    });

    if (!quiz) {
      return NextResponse.json({ error: "Шалгалт олдсонгүй." }, { status: 404 });
    }

    // Score calculation
    let correctCount = 0;
    for (const question of quiz.questions) {
      const userAnswer = answers[question.id];
      if (userAnswer === question.correctIndex) {
        correctCount++;
      }
    }

    const score = quiz.questions.length > 0
      ? Math.round((correctCount / quiz.questions.length) * 100)
      : 0;
    const passed = score >= quiz.passingScore;

    // Save attempt
    const attempt = await prisma.quizAttempt.create({
      data: {
        userId: session.user.id,
        quizId,
        score,
        passed,
        answers,
      },
    });

    // If passed, mark lesson as complete
    if (passed) {
      await prisma.lessonProgress.upsert({
        where: {
          userId_lessonId: {
            userId: session.user.id,
            lessonId: quiz.lessonId,
          },
        },
        create: {
          userId: session.user.id,
          lessonId: quiz.lessonId,
          completed: true,
          completedAt: new Date(),
        },
        update: {
          completed: true,
          completedAt: new Date(),
        },
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        score,
        passed,
        correctCount,
        totalQuestions: quiz.questions.length,
        passingScore: quiz.passingScore,
        attemptId: attempt.id,
      },
    });
  } catch (error) {
    console.error("Quiz submit error:", error);
    return NextResponse.json({ error: "Системийн алдаа." }, { status: 500 });
  }
}
