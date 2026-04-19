import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { CourseGridClient } from "@/components/marketing/CourseGridClient";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Сургалтууд — Бүх ISO сургалтууд",
  description: "Олон улсад хүлээн зөвшөөрөгдсөн ISO 9001, 14001, 45001, 27001, 22000 стандартын сертификат сургалтууд",
};

interface Props {
  searchParams: Promise<{ tab?: string }>;
}

export default async function CoursesPage({ searchParams }: Props) {
  const params = await searchParams;
  const activeTab = params.tab || "all";

  const courses = await prisma.course.findMany({
    where: { active: true },
    orderBy: { createdAt: "desc" },
  });

  // Serialize for client component
  const serializedCourses = courses.map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    description: c.description,
    isoStandard: c.isoStandard,
    level: c.level,
    price: c.price,
    duration: c.duration,
  }));

  return (
    <div className="max-w-[1240px] mx-auto px-10 py-14">
      <div className="text-center mb-12">
        <div className="font-mono text-xs text-[#b8860b] uppercase tracking-widest mb-3 flex items-center justify-center gap-2">
          <span className="w-5 h-0.5 bg-[#b8860b]" />
          Сургалтын хөтөлбөр
          <span className="w-5 h-0.5 bg-[#b8860b]" />
        </div>
        <h1 className="font-serif text-4xl font-bold text-[#0f1923] mb-4">
          Бүх ISO сургалтууд
        </h1>
        <p className="text-[#7f8c8d] max-w-lg mx-auto">
          Олон улсад хүлээн зөвшөөрөгдсөн стандартуудын мэргэжлийн сургалтууд.
          Өөрийн хүсэлтээр сонгоорой.
        </p>
        <p className="text-sm text-[#b8860b] mt-2 font-semibold">
          🎓 {courses.length}+ сургалт • IRCA бүртгэлтэй
        </p>
      </div>

      <CourseGridClient courses={serializedCourses} activeTab={activeTab} />
    </div>
  );
}
