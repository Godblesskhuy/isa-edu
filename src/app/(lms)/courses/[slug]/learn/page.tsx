import { Metadata } from "next";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import { CoursePlayerClient } from "../CoursePlayerClient";
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Курс - Сургалт" };

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function CourseLearnPage({ params }: Props) {
  const { slug } = await params;
  const session = await auth();

  if (!session?.user?.id) {
    redirect(`/login?callbackUrl=/courses/${slug}/learn`);
  }

  const course = await prisma.course.findUnique({
    where: { slug },
    include: {
      modules: {
        orderBy: { orderIndex: "asc" },
        include: {
          lessons: {
            orderBy: { orderIndex: "asc" },
            include: {
              quiz: {
                include: {
                  questions: { orderBy: { orderIndex: "asc" } },
                },
              },
            },
          },
        },
      },
    },
  });

  if (!course) notFound();

  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
  });

  if (!enrollment) {
    redirect(`/courses/${slug}`);
  }

  const lessonProgress = await prisma.lessonProgress.findMany({
    where: {
      userId: session.user.id,
      lesson: { module: { courseId: course.id } },
    },
  });

  const progressMap: Record<string, { completed: boolean; watchedSeconds: number }> = {};
  for (const p of lessonProgress) {
    progressMap[p.lessonId] = {
      completed: p.completed,
      watchedSeconds: p.watchedSeconds,
    };
  }

  return (
    <CoursePlayerClient
      course={course as any}
      enrollment={enrollment}
      progressMap={progressMap}
      isLoggedIn={true}
    />
  );
}
