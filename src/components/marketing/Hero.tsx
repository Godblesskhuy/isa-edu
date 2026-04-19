"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const upcomingCourses = [
  {
    tag: "ISO 9001",
    tagClass: "bg-[rgba(26,82,118,.12)] text-[#1a5276] border border-[rgba(26,82,118,.2)]",
    title: "Чанарын менежментийн дотоод аудитор",
    date: "4-р сар 14",
    duration: "5 хоног",
  },
  {
    tag: "ISO 45001",
    tagClass: "bg-[rgba(192,57,43,.12)] text-[#c0392b] border border-[rgba(192,57,43,.2)]",
    title: "ХЭМАБ тэргүүлэх аудитор",
    date: "4-р сар 21",
    duration: "5 хоног",
  },
  {
    tag: "ISO 14001",
    tagClass: "bg-[rgba(39,174,96,.12)] text-[#27ae60] border border-[rgba(39,174,96,.2)]",
    title: "Байгаль орчны дотоод аудитор",
    date: "5-р сар 5",
    duration: "3 хоног",
  },
  {
    tag: "ISO 27001",
    tagClass: "bg-[rgba(142,68,173,.12)] text-[#8e44ad] border border-[rgba(142,68,173,.2)]",
    title: "Мэдээллийн аюулгүй байдал",
    date: "5-р сар 12",
    duration: "5 хоног",
  },
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Create floating particles
    if (particlesRef.current) {
      const container = particlesRef.current;
      for (let i = 0; i < 20; i++) {
        const particle = document.createElement("div");
        particle.className = "particle animate-float";
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 8}s`;
        particle.style.animationDuration = `${6 + Math.random() * 6}s`;
        particle.style.width = `${2 + Math.random() * 4}px`;
        particle.style.height = particle.style.width;
        particle.style.opacity = `${0.1 + Math.random() * 0.3}`;
        container.appendChild(particle);
      }
    }

    // Intersection Observer for scroll reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-hero" />

      {/* Floating particles */}
      <div ref={particlesRef} className="particle-container opacity-30" />

      {/* Animated gradient orbs */}
      <div className="absolute top-20 -left-40 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#b8860b]/10 to-transparent blur-3xl animate-float" />
      <div className="absolute bottom-20 -right-40 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#1a5276]/10 to-transparent blur-3xl animate-float" style={{ animationDelay: "3s" }} />

      {/* Content */}
      <div className="relative z-10 px-10 py-20 max-w-[1240px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="reveal inline-flex items-center gap-3 px-4 py-2 rounded-full glass-gold border border-[rgba(184,134,11,.2)] animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-[#b8860b] animate-pulse" />
              <span className="font-mono text-xs text-[#b8860b] uppercase tracking-widest">
                2017 оноос — Монголын тэргүүлэгч
              </span>
            </div>

            {/* Headline */}
            <h1 className="reveal font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
              <span className="text-[#0f1923]">Дэлхийн</span>
              <br />
              <span className="text-gradient-gold">стандартыг</span>
              <br />
              <span className="text-[#0f1923]">Монголд нэвтрүүлэх</span>
            </h1>

            {/* Description */}
            <p className="reveal delay-200 text-lg md:text-xl leading-relaxed text-[#7f8c8d] max-w-lg">
              Олон улсад хүлээн зөвшөөрөгдсөн ISO стандартын сертификат
              сургалтаар мэргэжлийн ур чадвараа дээшлүүлж, карьераа шинэ
              түвшинд гаргаарай.
            </p>

            {/* CTA Buttons */}
            <div className="reveal delay-300 flex flex-wrap gap-4">
              <Link
                href="/courses"
                className="btn-premium group inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#b8860b] to-[#d4a017] text-white font-bold text-base hover:shadow-gold"
              >
                <span>Сургалтын хөтөлбөр</span>
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-[#0f1923]/20 text-[#0f1923] font-semibold hover:border-[#b8860b] hover:text-[#b8860b] transition-all"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span>Зөвлөгөө авах</span>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="reveal delay-400 flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl glass-gold flex items-center justify-center">
                  <span className="text-2xl">🏆</span>
                </div>
                <div>
                  <div className="font-semibold text-sm text-[#0f1923]">IRCA бүртгэлтэй</div>
                  <div className="text-xs text-[#7f8c8d]">Олон улсын стандарт</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl glass-gold flex items-center justify-center">
                  <span className="text-2xl">🌍</span>
                </div>
                <div>
                  <div className="font-semibold text-sm text-[#0f1923]">30+ сургалтын чиглэл</div>
                  <div className="text-xs text-[#7f8c8d]">Дэлхийд хүлээн зөвшөөрөгдсөн</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Cards */}
          <div className="relative">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-[rgba(184,134,11,.08)]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-[rgba(184,134,11,.04)] animate-float" />

            {/* Main card */}
            <div className="reveal-scale delay-200 relative z-10 bg-white/80 glass backdrop-blur-xl rounded-3xl p-8 shadow-premium border border-white/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#b8860b] to-[#d4a017] flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div>
                  <div className="font-mono text-xs text-[#b8860b] uppercase tracking-widest">
                    Удахгүй эхлэх
                  </div>
                  <div className="font-semibold text-sm text-[#0f1923]">2026 II улирал</div>
                </div>
              </div>

              <div className="space-y-1">
                {upcomingCourses.map((course, i) => (
                  <div
                    key={i}
                    className="group flex items-center gap-4 py-4 px-3 rounded-xl hover:bg-[#faf8f4] transition-all cursor-pointer"
                  >
                    <div className="flex-1">
                      <span className={`inline-block text-xs font-bold px-3 py-1.5 rounded-lg mb-2 ${course.tagClass}`}>
                        {course.tag}
                      </span>
                      <div className="font-semibold text-sm text-[#0f1923] leading-snug">
                        {course.title}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-medium text-[#b8860b]">{course.date}</div>
                      <div className="text-xs text-[#7f8c8d]">{course.duration}</div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[rgba(184,134,11,.08)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-4 h-4 text-[#b8860b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating stats card */}
            <div className="reveal-scale delay-500 absolute -bottom-6 -right-4 z-20 glass-dark rounded-2xl p-6 animate-float" style={{ animationDelay: "2s" }}>
              <div className="flex items-center gap-4">
                <div className="font-serif text-4xl font-bold text-gradient-gold">
                  98%
                </div>
                <div className="text-sm leading-relaxed text-white/90">
                  Шалгалтын<br />амжилтын хувь
                </div>
              </div>
            </div>

            {/* Floating ISO badge */}
            <div className="reveal-scale delay-700 absolute -top-4 -left-4 z-20 bg-white rounded-2xl p-4 shadow-premium animate-float" style={{ animationDelay: "1s" }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1a5276] to-[#2e86c1] flex items-center justify-center text-white font-bold text-sm">
                  ISO
                </div>
                <div>
                  <div className="font-bold text-sm text-[#0f1923]">IRCA</div>
                  <div className="text-xs text-[#7f8c8d]">Acknowledged</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--bg)] to-transparent" />
    </section>
  );
}
