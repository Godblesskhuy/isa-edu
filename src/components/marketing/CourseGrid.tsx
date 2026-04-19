import { prisma } from "@/lib/prisma";
import { CourseCard } from "./CourseCard";

export async function CourseGrid() {
  const courses = await prisma.course.findMany({
    where: { active: true, featured: true },
    take: 6,
    orderBy: { createdAt: "desc" },
  });

  if (courses.length === 0) return null;

  return (
    <section className="px-6 lg:px-10 py-20 max-w-[1400px] mx-auto" id="courses">
      {/* Header */}
      <div className="reveal flex justify-between items-end mb-12 flex-wrap gap-6">
        <div>
          <div className="font-mono text-xs text-[#b8860b] uppercase tracking-widest mb-3 flex items-center gap-3">
            <span className="w-8 h-0.5 bg-[#b8860b]" />
            Сургалтын хөтөлбөр
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#0f1923] tracking-tight">
            ISO стандартын мэргэжлийн сургалтууд
          </h2>
        </div>

        <a
          href="/courses"
          className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-[rgba(184,134,11,.2)] text-[#2c3e50] font-semibold hover:border-[#b8860b] hover:text-[#b8860b] transition-all hover:-translate-y-0.5"
        >
          <span>Бүх сургалтууд</span>
          <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, i) => (
          <div
            key={course.id}
            className="reveal"
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <CourseCard
              slug={course.slug}
              title={course.title}
              description={course.description}
              isoStandard={course.isoStandard}
              level={course.level}
              price={course.price}
              duration={course.duration}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
