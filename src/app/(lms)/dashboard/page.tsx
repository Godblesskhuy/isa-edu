import { Metadata } from "next";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const [enrollments, certificates] = await Promise.all([
    prisma.enrollment.findMany({
      where: { userId: session.user.id },
      include: {
        course: {
          include: {
            modules: {
              include: { lessons: { select: { id: true } } },
            },
          },
        },
      },
      orderBy: { enrolledAt: "desc" },
    }),
    prisma.certificate.findMany({
      where: { userId: session.user.id },
      orderBy: { issuedAt: "desc" },
    }),
  ]);

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, email: true, createdAt: true },
  });

  const inProgress = enrollments.filter((e) => e.progress < 100);
  const completed = enrollments.filter((e) => e.progress >= 100);

  return (
    <div className="max-w-[1240px] mx-auto px-10 py-10">
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-serif text-3xl font-bold text-[#0f1923] mb-1">
          Сайн уу, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-[#7f8c8d]">
          {user?.email} • {enrollments.length} сургалтаар суралцсан
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-5 mb-10">
        <div className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-6">
          <div className="font-serif text-3xl font-bold text-[#b8860b]">
            {enrollments.length}
          </div>
          <div className="text-sm text-[#7f8c8d] mt-1">Нийт сургалт</div>
        </div>
        <div className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-6">
          <div className="font-serif text-3xl font-bold text-[#b8860b]">
            {inProgress.length}
          </div>
          <div className="text-sm text-[#7f8c8d] mt-1">Үргэлжлүүлэх</div>
        </div>
        <div className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-6">
          <div className="font-serif text-3xl font-bold text-[#b8860b]">
            {completed.length}
          </div>
          <div className="text-sm text-[#7f8c8d] mt-1">Дуусгасан</div>
        </div>
      </div>

      {/* In Progress */}
      {inProgress.length > 0 && (
        <div className="mb-10">
          <h2 className="font-serif text-xl font-bold text-[#0f1923] mb-5">
            🔄 Үргэлжлүүлэх
          </h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-4">
            {inProgress.map((enrollment) => {
              const course = enrollment.course;
              const totalLessons = course.modules.reduce(
                (acc, m) => acc + m.lessons.length,
                0
              );

              return (
                <Link
                  key={enrollment.id}
                  href={`/courses/${course.slug}/learn`}
                  className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-6 hover:shadow-[0_8px_40px_rgba(184,134,11,.1)] hover:-translate-y-0.5 transition-all block"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-lg bg-[rgba(26,82,118,.08)] text-[#1a5276]">
                        {course.isoStandard}
                      </span>
                    </div>
                    <span className="text-xs text-[#7f8c8d]">
                      {course.duration}
                    </span>
                  </div>
                  <h3 className="font-bold text-[#0f1923] mb-3 line-clamp-2">
                    {course.title}
                  </h3>
                  {/* Progress bar */}
                  <div className="mb-2">
                    <div className="flex justify-between text-xs text-[#7f8c8d] mb-1">
                      <span>Явц</span>
                      <span>{Math.round(enrollment.progress)}%</span>
                    </div>
                    <div className="h-1.5 bg-[#f5f1ea] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#b8860b] transition-all"
                        style={{ width: `${enrollment.progress}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-xs text-[#7f8c8d]">
                    {totalLessons} хичээл • {enrollment.enrolledAt.toLocaleDateString("mn-MN")}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Certificates */}
      {certificates.length > 0 && (
        <div className="mb-10">
          <h2 className="font-serif text-xl font-bold text-[#0f1923] mb-5">
            📜 Гэрчилгээнүүд
          </h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="bg-gradient-to-br from-[#0f1923] to-[#142332] rounded-xl p-6 text-white"
              >
                <div className="text-[#b8860b] font-mono text-xs mb-3">
                  {cert.certificateNo}
                </div>
                <h3 className="font-bold text-base mb-1 leading-snug">
                  {cert.courseName}
                </h3>
                <p className="text-white/50 text-xs mb-4">
                  Огноо: {cert.issuedAt.toLocaleDateString("mn-MN")}
                </p>
                <div className="flex gap-3">
                  <a
                    href={`/verify/${cert.certificateNo}`}
                    className="text-xs text-[#b8860b] hover:underline"
                  >
                    Баталгаажуулах ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Browse more */}
      <div className="text-center">
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#b8860b] text-white font-bold hover:bg-[#d4a017] transition-all"
        >
          Шинэ сургалт сонгох →
        </Link>
      </div>
    </div>
  );
}
