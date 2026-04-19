"use client";

import { useState } from "react";
import Link from "next/link";

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    try {
      const res = await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div>
      <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
        <svg className="w-4 h-4 text-[#b8860b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        Шинэ мэдээ
      </h4>
      <p className="text-sm text-white/60 leading-relaxed mb-4">
        Бүртгүүлээд шинэ сургалт, хямдралын мэдээлэл авна.
      </p>
      {status === "success" ? (
        <div className="flex items-center gap-2 text-sm text-green-400 font-semibold bg-green-400/10 px-4 py-3 rounded-xl border border-green-400/20">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Бүртгэлтэй боллоо!
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.mn"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#b8860b] focus:bg-white/10 transition-all"
          />
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#b8860b] to-[#d4a017] text-white text-sm font-bold hover:shadow-gold transition-all hover:-translate-y-0.5"
          >
            Бүртгүүлэх
          </button>
          {status === "error" && (
            <p className="text-xs text-red-400">Алдаа гарлаа. Дахин оролдоно уу.</p>
          )}
        </form>
      )}
    </div>
  );
}

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-24 px-6 bg-[#0f1923] text-center">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#b8860b]/20 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-[#1a5276]/20 to-transparent blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#b8860b]/10 border border-[#b8860b]/20 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#b8860b] animate-pulse" />
          <span className="font-mono text-xs text-[#b8860b] uppercase tracking-widest">
            ISA Academy
          </span>
        </div>

        <h2 className="reveal font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
          Мэргэжлийн карьераа
          <br />
          <span className="text-gradient-gold">дараагийн түвшинд</span> гарга
        </h2>

        <p className="reveal delay-200 text-lg text-white/50 max-w-xl mx-auto leading-relaxed mb-10">
          2,400+ төгсөгчийн нэг болж, олон улсад хүлээн зөвшөөрөгдсөн ISO
          сертификаттай мэргэжилтэн болоорой.
        </p>

        <div className="reveal delay-300 flex gap-4 justify-center flex-wrap">
          <Link
            href="/register"
            className="btn-premium group inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#b8860b] to-[#d4a017] text-white font-bold text-base hover:shadow-gold"
          >
            <span>Бүртгүүлэх</span>
            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <a
            href="tel:7711-9218"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:border-[#b8860b] hover:text-[#b8860b] transition-all backdrop-blur-sm"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>7711-9218</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <>
      <footer className="bg-[#0f1923]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl overflow-hidden shadow-gold flex-shrink-0">
                  <img
                    src="/logo.jpg"
                    alt="ISA Logo"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const img = e.currentTarget as HTMLImageElement;
                      img.style.display = 'none';
                      const fallback = img.parentElement?.querySelector('.logo-fallback') as HTMLElement | null;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  <div className="logo-fallback hidden w-full h-full bg-gradient-to-br from-[#b8860b] to-[#d4a017] flex items-center justify-center text-white font-serif font-bold text-lg shadow-gold">
                    ISA
                  </div>
                </div>
                <div className="leading-tight">
                  <div className="font-serif font-bold text-white text-lg">
                    Олон Улсын Стандартын Академи
                  </div>
                  <div className="text-[10px] text-white/40 tracking-widest uppercase">
                    INTERNATIONAL STANDARDS ACADEMY
                  </div>
                </div>
              </div>
              <p className="text-sm text-white/60 leading-relaxed max-w-md">
                2017 оноос Монгол Улсын хэмжээнд олон улсад хүлээн зөвшөөрөгдсөн
                ISO стандартын сургалтуудыг зохион байгуулж байна.
              </p>
              <div className="flex gap-4 mt-6">
                <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/60 hover:bg-[#b8860b] hover:text-white transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/60 hover:bg-[#b8860b] hover:text-white transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/60 hover:bg-[#b8860b] hover:text-white transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.5c.312 0 .604-.062.854-.178l6.96-5.451c.263-.19.4-.46.4-.742v-15.303c0-.412-.195-.772-.5-.928v.021zm-14.592 16.722v-8.554h-3.12v8.554h3.12zm-1.56-9.702v6.675h-3.12v-6.675h3.12zm-1.56 8.202v-10.93h-3.12v10.93h3.12zm12.056-2.886c0-2.012-1.635-3.656-3.648-3.656h-4.392v10.929h4.392c2.013 0 3.648-1.644 3.648-3.656v-3.617zm-6.048 0v-3.617c0-1.092.885-1.98 1.975-1.98h4.392v3.617c0 2.012-1.635 3.656-3.648 3.656h-2.719v.004z"/></svg>
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-sm font-bold text-white mb-5">Сургалт</h4>
              <ul className="flex flex-col gap-3">
                {[
                  "Хэрэгжүүлэлтийн сургалт",
                  "Дотоод аудитор",
                  "Тэргүүлэх аудитор",
                  "Чанарын менежер",
                  "E-сургалт",
                ].map((item) => (
                  <li key={item}>
                    <Link
                      href="/courses"
                      className="text-sm text-white/50 hover:text-[#b8860b] transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-5">Үйлчилгээ</h4>
              <ul className="flex flex-col gap-3">
                {[
                  { label: "Зөвлөх үйлчилгээ", href: "/contact" },
                  { label: "Менторшип", href: "/contact" },
                  { label: "Гадаад сургалт", href: "/contact" },
                  { label: "Гарын авлага", href: "/books" },
                  { label: "Блог", href: "/blog" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/50 hover:text-[#b8860b] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <NewsletterForm />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-6 text-sm text-white/40">
              <span>
                © 2026 ISA — Олон Улсын Стандартын Академи
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/40">
              <span>Powered by</span>
              <span className="text-[#b8860b] font-semibold">NueraTech</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
