import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { formatPrice, courseLevelLabel, isoTagColor } from "@/lib/utils";
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Курс" };

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const session = await auth();

  const course = await prisma.course.findUnique({
    where: { slug },
    include: {
      modules: {
        orderBy: { orderIndex: "asc" },
        include: {
          lessons: {
            orderBy: { orderIndex: "asc" },
            select: {
              id: true,
              title: true,
              duration: true,
              orderIndex: true,
              isFree: true,
            },
          },
        },
      },
      _count: { select: { enrollments: true } },
    },
  });

  if (!course) notFound();

  // Check if user is enrolled
  const isEnrolled = session?.user?.id
    ? !!(await prisma.enrollment.findUnique({
        where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
      }))
    : false;

  const totalLessons = course.modules.reduce(
    (acc: number, m) => acc + m.lessons.length,
    0
  );
  const colors = isoTagColor(course.isoStandard);

  return (
    <div className="max-w-5xl mx-auto px-10 py-14">
      {/* Breadcrumb */}
      <div className="text-xs text-[#7f8c8d] mb-8">
        <Link href="/" className="hover:text-[#b8860b]">Нүүр</Link>
        {" / "}
        <Link href="/courses" className="hover:text-[#b8860b]">Сургалтууд</Link>
        {" / "}
        <span className="text-[#b8860b]">{course.title}</span>
      </div>

      <div className="grid grid-cols-[1fr,380px] gap-10">
        {/* Main */}
        <div>
          <div className="mb-4">
            <span
              className="font-mono text-xs font-semibold px-3 py-1.5 rounded-lg"
              style={{ background: colors.bg, color: colors.text }}
            >
              {course.isoStandard}
            </span>
            <span className="ml-3 text-xs text-[#7f8c8d]">
              {courseLevelLabel(course.level)}
            </span>
          </div>

          <h1 className="font-serif text-3xl font-bold text-[#0f1923] mb-4 leading-snug">
            {course.title}
          </h1>

          <p className="text-[#7f8c8d] leading-relaxed mb-8">
            {course.description}
          </p>

          {/* Course content */}
          <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] overflow-hidden mb-8">
            <div className="px-6 py-4 border-b border-[rgba(184,134,11,.08)]">
              <h3 className="font-bold text-[#0f1923]">Курсийн агуулга</h3>
              <p className="text-xs text-[#7f8c8d] mt-1">
                {course.modules.length} модуль • {totalLessons} хичээл
              </p>
            </div>
            <div className="divide-y divide-[rgba(184,134,11,.06)]">
              {course.modules.map((module) => (
                <div key={module.id}>
                  <div className="px-6 py-3 bg-[#faf8f4]">
                    <span className="text-xs font-semibold text-[#7f8c8d] uppercase tracking-wider">
                      {module.title}
                    </span>
                  </div>
                  {module.lessons.map((lesson) => (
                    <div key={lesson.id} className="px-6 py-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[#7f8c8d] text-xs">
                          {lesson.orderIndex + 1}.
                        </span>
                        <span className="text-sm text-[#2c3e50]">{lesson.title}</span>
                        {lesson.isFree && (
                          <span className="text-xs px-1.5 py-0.5 rounded bg-[rgba(184,134,11,.08)] text-[#b8860b] font-bold">
                            FREE
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-[#7f8c8d]">
                        {Math.floor(lesson.duration / 60)}:{(lesson.duration % 60).toString().padStart(2, "0")}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-4 text-center">
              <div className="font-serif text-xl font-bold text-[#b8860b]">
                {totalLessons}
              </div>
              <div className="text-xs text-[#7f8c8d]">Хичээл</div>
            </div>
            <div className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-4 text-center">
              <div className="font-serif text-xl font-bold text-[#b8860b]">
                {course._count.enrollments}
              </div>
              <div className="text-xs text-[#7f8c8d]">Бүртгэлтэй</div>
            </div>
            <div className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-4 text-center">
              <div className="font-serif text-xl font-bold text-[#b8860b]">
                {course.duration.split("·")[1]?.trim() || course.duration}
              </div>
              <div className="text-xs text-[#7f8c8d]">Хугацаа</div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-7 sticky top-24">
            <div className="font-serif text-3xl font-bold text-[#b8860b] mb-1">
              {course.price === 0 ? "Үнэгүй" : formatPrice(course.price)}
            </div>
            <p className="text-xs text-[#7f8c8d] mb-6">{course.duration}</p>

            {isEnrolled ? (
              <Link
                href={`/courses/${course.slug}/learn`}
                className="block w-full text-center py-3.5 rounded-xl bg-[#b8860b] text-white font-bold text-base mb-3 hover:bg-[#d4a017] transition-all"
              >
                🎓 Сургалт үргэлжлүүлэх →
              </Link>
            ) : (
              <Link
                href={course.price === 0 ? `/courses/${course.slug}/learn` : `/checkout?courseId=${course.id}`}
                className="block w-full text-center py-3.5 rounded-xl bg-[#b8860b] text-white font-bold text-base mb-3 hover:bg-[#d4a017] transition-all"
              >
                {course.price === 0 ? "Эхлэх →" : "Бүртгүүлэх →"}
              </Link>
            )}

            <Link
              href="/dashboard"
              className="block w-full text-center py-3 rounded-xl border border-[rgba(184,134,11,.12)] text-[#7f8c8d] text-sm hover:border-[#b8860b] hover:text-[#b8860b] transition-all"
            >
              Dashboard руу орно уу
            </Link>

            <div className="mt-6 space-y-3 pt-6 border-t border-[rgba(184,134,11,.08)]">
              <h4 className="text-xs font-semibold text-[#7f8c8d] uppercase tracking-wider">
                Энэ курсэнд:
              </h4>
              {[
                "🎥 HD видео хичээлүүд",
                "📝 Онлайн шалгалт",
                "📜 Олон улсын сертификат",
                "💬 Мэргэжилтний зөвлөгөө",
                "📱 Аль ч төхөөрөмжөөс",
                "♾️ 12 сар хандах эрх",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-[#2c3e50]">
                  <span className="text-[#b8860b]">✓</span>
                  {item.replace(/^[^\s]+\s/, "")}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
