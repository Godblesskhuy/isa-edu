"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { formatPrice, courseLevelLabel, isoTagColor } from "@/lib/utils";

interface CourseCardProps {
  slug: string;
  title: string;
  description: string;
  isoStandard: string;
  level: string;
  price: number;
  duration: string;
}

export function CourseCard({
  slug,
  title,
  description,
  isoStandard,
  level,
  price,
  duration,
}: CourseCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const colors = isoTagColor(isoStandard);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    };

    card.addEventListener("mousemove", handleMouseMove);
    return () => card.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <Link href={`/courses/${slug}`}>
      <div
        ref={cardRef}
        className="group relative bg-white/80 glass rounded-2xl p-7 transition-all duration-500 cursor-pointer hover:shadow-[0_25px_50px_rgba(15,25,35,0.1)] hover:-translate-y-2"
        style={{
          border: "1px solid rgba(184, 134, 11, 0.12)",
        }}
      >
        {/* Glow effect on hover */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(184, 134, 11, 0.08) 0%, transparent 50%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10">
          {/* Top row */}
          <div className="flex justify-between items-start mb-4">
            <span
              className="font-mono text-xs font-semibold px-3 py-1.5 rounded-lg"
              style={{ background: colors.bg, color: colors.text }}
            >
              {isoStandard}
            </span>
            <span className="text-xs text-[#7f8c8d] bg-[rgba(184,134,11,.06)] px-2 py-1 rounded-lg">
              {courseLevelLabel(level)}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-lg text-[#0f1923] leading-snug mb-3 group-hover:text-[#b8860b] transition-colors line-clamp-2">
            {title}
          </h3>

          {/* Description */}
          <p className="text-sm text-[#7f8c8d] leading-relaxed mb-6 line-clamp-2">
            {description}
          </p>

          {/* Bottom row */}
          <div className="flex justify-between items-center pt-4 border-t border-black/[0.04]">
            <div>
              <div className="font-serif text-2xl font-bold text-[#b8860b]">
                {price === 0 ? "Үнэгүй" : formatPrice(price)}
              </div>
              <div className="text-xs text-[#7f8c8d]">{duration}</div>
            </div>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#b8860b] to-[#d4a017] flex items-center justify-center text-white shadow-gold opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom gradient line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#b8860b] to-[#d4a017] rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    </Link>
  );
}
