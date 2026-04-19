import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Нэвтрэх",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#faf8f4] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#b8860b] to-[#d4a017] flex items-center justify-center text-white font-serif font-bold text-lg">
              ISA
            </div>
            <div className="text-left leading-tight">
              <div className="font-serif font-bold text-[#0f1923]">
                ISA
              </div>
              <div className="text-[10px] text-[#7f8c8d] tracking-widest uppercase">
                Олон Улсын Стандартын Академи
              </div>
            </div>
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
