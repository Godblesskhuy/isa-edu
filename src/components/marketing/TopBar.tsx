"use client";

import { useEffect, useState } from "react";

export function TopBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`bg-[#0f1923]/95 backdrop-blur-sm text-white/60 text-xs py-2.5 px-6 lg:px-10 flex justify-between items-center transition-all duration-500 z-40 ${
        scrolled ? "hidden" : "block"
      }`}
    >
      <div className="hidden md:flex items-center gap-6">
        <a
          href="https://maps.google.com/?q=Sukhbaatar+District+Metro+Business+Center+Ulaanbaatar"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-[#b8860b] transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>Сүхбаатар дүүрэг, Метро бизнес төв, 10 давхар</span>
        </a>
        <span className="text-white/20">|</span>
        <a
          href="tel:7711-9218"
          className="flex items-center gap-2 hover:text-[#b8860b] transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span>7711-9218</span>
        </a>
        <span className="text-white/20">|</span>
        <a
          href="mailto:info@isa.edu.mn"
          className="flex items-center gap-2 hover:text-[#b8860b] transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span>info@isa.edu.mn</span>
        </a>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden sm:flex items-center gap-4">
          <a href="#" className="hover:text-[#b8860b] transition-colors">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
            </svg>
          </a>
          <a href="#" className="hover:text-[#b8860b] transition-colors">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.5c.312 0 .604-.062.854-.178l6.96-5.451c.263-.19.4-.46.4-.742v-15.303c0-.412-.195-.772-.5-.928v.021zm-14.592 16.722v-8.554h-3.12v8.554h3.12zm-1.56-9.702v6.675h-3.12v-6.675h3.12zm-1.56 8.202v-10.93h-3.12v10.93h3.12zm12.056-2.886c0-2.012-1.635-3.656-3.648-3.656h-4.392v10.929h4.392c2.013 0 3.648-1.644 3.648-3.656v-3.617z"/>
            </svg>
          </a>
        </div>
        <a
          href="/dashboard"
          className="text-[#b8860b] font-semibold hover:text-[#d4a017] transition-colors flex items-center gap-2"
        >
          <span>E-сургалт нэвтрэх</span>
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </div>
  );
}
