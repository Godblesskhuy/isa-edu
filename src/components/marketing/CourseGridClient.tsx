"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CourseCard } from "./CourseCard";

interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  isoStandard: string;
  level: string;
  price: number;
  duration: string;
}

const TABS = [
  { key: "all", label: "Бүгд" },
  { key: "IMPLEMENTATION", label: "Хэрэгжүүлэлт" },
  { key: "INTERNAL_AUDITOR", label: "Дотоод аудитор" },
  { key: "LEAD_AUDITOR", label: "Тэргүүлэх аудитор" },
  { key: "MANAGER", label: "Менежер" },
];

interface Props {
  courses: Course[];
  activeTab?: string;
}

export function CourseGridClient({ courses, activeTab = "all" }: Props) {
  const router = useRouter();

  const filtered =
    activeTab === "all"
      ? courses
      : courses.filter((c) => c.level === activeTab);

  return (
    <>
      {/* Interactive tabs */}
      <div className="flex gap-2 flex-wrap justify-center mb-10">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => {
              if (tab.key === "all") {
                router.push("/courses");
              } else {
                router.push(`/courses?tab=${tab.key}`);
              }
            }}
            className={`px-5 py-2 rounded-lg text-sm font-semibold border transition-all ${
              activeTab === tab.key
                ? "bg-[#b8860b] text-white border-[#b8860b]"
                : "border-[rgba(184,134,11,.12)] text-[#2c3e50] hover:bg-[#b8860b] hover:text-white hover:border-[#b8860b]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(360px,1fr))] gap-5">
          {filtered.map((course, i) => (
            <div
              key={course.id}
              style={{ animationDelay: `${i * 0.05}s` }}
              className="animate-fade-up"
            >
              <CourseCard {...course} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-[#7f8c8d]">
          <div className="text-4xl mb-4">📚</div>
          <p className="text-lg font-semibold mb-1">Сургалт олдсонгүй</p>
          <p className="text-sm">Өөр ангилал сонгох эсвэл бидэнтэй холбогдох</p>
          <button
            onClick={() => router.push("/courses")}
            className="mt-4 px-6 py-2 rounded-lg border border-[rgba(184,134,11,.12)] text-sm font-semibold hover:border-[#b8860b] hover:text-[#b8860b] transition-all"
          >
            Бүх сургалтууд
          </button>
        </div>
      )}
    </>
  );
}
