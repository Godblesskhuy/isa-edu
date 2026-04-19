"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Menu, X, ChevronDown, User, LogOut, LayoutDashboard } from "lucide-react";

const navLinks = [
  { href: "/", label: "Нүүр" },
  { href: "/courses", label: "Сургалт" },
  { href: "/books", label: "Ном, гарын авлага" },
  { href: "/pricing", label: "Үнийн мэдээлэл" },
  { href: "/about", label: "Бидний тухай" },
  { href: "/contact", label: "Холбоо барих" },
];

export function Navbar() {
  const { data: session, status } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const isAdmin = (session?.user as any)?.role === "ADMIN" || (session?.user as any)?.role === "INSTRUCTOR";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 glass shadow-premium py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 flex-shrink-0 group">
          <div className="w-12 h-12 rounded-xl overflow-hidden shadow-gold">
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
            <div className="logo-fallback hidden w-full h-full bg-gradient-to-br from-[#b8860b] to-[#d4a017] items-center justify-center text-white font-serif font-bold text-lg tracking-wide">
              ISA
            </div>
          </div>
          <div className="leading-tight hidden md:block">
            <div className={`font-serif font-bold text-lg transition-colors ${scrolled ? "text-[#0f1923]" : "text-white"}`}>
              Олон Улсын Стандартын Академи
            </div>
            <div className="text-[7px] text-[#7f8c8d] tracking-widest uppercase">
              INTERNATIONAL STANDARDS ACADEMY
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden xl:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-all relative group ${
                scrolled ? "text-[#2c3e50] hover:text-[#b8860b]" : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#b8860b] rounded scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </Link>
          ))}

          {status === "loading" ? (
            <div className="w-24 h-9 rounded-lg bg-white/20 animate-pulse" />
          ) : session ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                  scrolled
                    ? "border-[rgba(184,134,11,.12)] hover:border-[#b8860b] bg-white/50"
                    : "border-white/20 hover:border-white/40 bg-white/10"
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#b8860b] to-[#d4a017] flex items-center justify-center">
                  <User size={14} className="text-white" />
                </div>
                <span className="font-medium text-sm max-w-[100px] truncate">
                  {session.user?.name?.split(" ")[0]}
                </span>
                <ChevronDown size={14} className="text-[#7f8c8d]" />
              </button>

              {userMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setUserMenuOpen(false)}
                  />
                  <div className="absolute right-0 top-full mt-3 w-56 bg-white rounded-2xl shadow-[0_20px_40px_rgba(15,25,35,0.1)] z-50 overflow-hidden animate-scale-in">
                    <div className="px-5 py-4 bg-gradient-to-r from-[#b8860b]/10 to-transparent border-b border-[rgba(184,134,11,.08)]">
                      <div className="font-bold text-sm text-[#0f1923] truncate">
                        {session.user?.name}
                      </div>
                      <div className="text-xs text-[#7f8c8d] truncate">
                        {session.user?.email}
                      </div>
                    </div>
                    <div className="py-2">
                      <Link
                        href="/dashboard"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-5 py-3 text-sm text-[#2c3e50] hover:bg-[#faf8f4] hover:text-[#b8860b] transition-colors"
                      >
                        <LayoutDashboard size={16} />
                        Dashboard
                      </Link>
                      {isAdmin && (
                        <Link
                          href="/admin"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-3 px-5 py-3 text-sm text-[#2c3e50] hover:bg-[#faf8f4] hover:text-[#b8860b] transition-colors"
                        >
                          <div className="w-4 h-4 rounded bg-[#b8860b]/10 flex items-center justify-center">
                            <span className="text-[10px] text-[#b8860b]">A</span>
                          </div>
                          Admin Panel
                        </Link>
                      )}
                    </div>
                    <div className="py-2 border-t border-[rgba(184,134,11,.08)]">
                      <button
                        onClick={() => {
                          setUserMenuOpen(false);
                          signOut({ callbackUrl: "/" });
                        }}
                        className="w-full flex items-center gap-3 px-5 py-3 text-sm text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <LogOut size={16} />
                        Гарах
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link
                href="/login"
                className={`text-sm font-medium transition-colors ${scrolled ? "text-[#2c3e50] hover:text-[#b8860b]" : "text-white/80 hover:text-white"}`}
              >
                Нэвтрэх
              </Link>
              <Link
                href="/register"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#b8860b] to-[#d4a017] text-white font-bold text-sm hover:shadow-gold transition-all hover:-translate-y-0.5"
              >
                Бүртгүүлэх
              </Link>
            </div>
          )}
        </div>

        {/* Mobile: hamburger */}
        <button
          className={`xl:hidden p-2 rounded-lg transition-colors ${scrolled ? "text-[#2c3e50]" : "text-white"} hover:text-[#b8860b]`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="absolute top-full left-0 right-0 bg-white/95 glass backdrop-blur-xl border-b border-[rgba(184,134,11,.12)] px-6 py-6 shadow-[0_20px_40px_rgba(15,25,35,0.1)] xl:hidden animate-scale-in">
            <div className="flex flex-col gap-1 mb-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-4 text-base font-medium text-[#2c3e50] hover:text-[#b8860b] border-b border-[rgba(184,134,11,.06)] last:border-0"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-3 pt-4 border-t border-[rgba(184,134,11,.12)]">
              {session ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="py-3 text-base font-medium text-[#2c3e50]"
                  >
                    Dashboard
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="py-3 text-base font-medium text-[#2c3e50]"
                    >
                      Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      signOut({ callbackUrl: "/" });
                    }}
                    className="py-3 text-base font-medium text-red-500 text-left"
                  >
                    Гарах
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="py-3 text-base font-medium text-[#2c3e50]"
                  >
                    Нэвтрэх
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="py-3 text-base font-bold text-[#b8860b]"
                  >
                    Бүртгүүлэх →
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
