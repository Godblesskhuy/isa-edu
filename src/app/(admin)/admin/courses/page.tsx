import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatPrice, courseLevelLabel, isoTagColor } from "@/lib/utils";
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Сургалтууд - Admin" };

export default async function AdminCoursesPage() {
  const courses = await prisma.course.findMany({
    include: {
      modules: {
        include: { lessons: { select: { id: true } } },
      },
      _count: { select: { enrollments: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-serif text-2xl font-bold text-[#0f1923]">Сургалтууд</h1>
        <Link
          href="/admin/courses/new"
          className="px-5 py-2.5 rounded-lg bg-[#b8860b] text-white font-semibold text-sm hover:bg-[#d4a017] transition-all"
        >
          + Шинэ курс
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="text-xs text-[#7f8c8d] border-b border-[rgba(184,134,11,.08)]">
              <th className="text-left px-6 py-3.5 font-medium">Курс</th>
              <th className="text-left px-6 py-3.5 font-medium">Стандарт</th>
              <th className="text-left px-6 py-3.5 font-medium">Түвшин</th>
              <th className="text-left px-6 py-3.5 font-medium">Үнэ</th>
              <th className="text-left px-6 py-3.5 font-medium">Хичээлүүд</th>
              <th className="text-left px-6 py-3.5 font-medium">Бүртгэлтэй</th>
              <th className="text-left px-6 py-3.5 font-medium">Статус</th>
              <th className="text-left px-6 py-3.5 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => {
              const totalLessons = course.modules.reduce((a, m) => a + m.lessons.length, 0);
              const colors = isoTagColor(course.isoStandard);
              return (
                <tr key={course.id} className="border-b border-[rgba(184,134,11,.04)] hover:bg-[#faf8f4]">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-sm text-[#0f1923] line-clamp-1 max-w-xs">
                      {course.title}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className="font-mono text-xs px-2 py-1 rounded"
                      style={{ background: colors.bg, color: colors.text }}
                    >
                      {course.isoStandard}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#7f8c8d]">
                    {courseLevelLabel(course.level)}
                  </td>
                  <td className="px-6 py-4 font-semibold text-[#b8860b]">
                    {course.price === 0 ? "Үнэгүй" : formatPrice(course.price)}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#7f8c8d]">
                    {totalLessons} хичээл / {course.modules.length} модуль
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-[#0f1923]">
                    {course._count.enrollments}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-block text-xs px-2.5 py-1 rounded-full font-semibold ${course.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {course.active ? "✓ Идэвхтэй" : "Идэвхгүй"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Link
                        href={`/admin/courses/${course.id}`}
                        className="text-xs text-[#b8860b] hover:underline"
                      >
                        Засах
                      </Link>
                      <Link
                        href={`/courses/${course.slug}`}
                        className="text-xs text-[#7f8c8d] hover:text-[#b8860b]"
                      >
                        ↗
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
