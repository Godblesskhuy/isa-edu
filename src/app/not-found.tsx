import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#faf8f4] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="font-serif text-[120px] font-bold text-[#b8860b]/10 leading-none mb-0">
          404
        </div>
        <div className="text-6xl mb-6 -mt-8">🔍</div>
        <h1 className="font-serif text-3xl font-bold text-[#0f1923] mb-3">
          Хуудас олдсонгүй
        </h1>
        <p className="text-[#7f8c8d] mb-8 leading-relaxed">
          Таны хайсан хуудас байхгүй байна. URL-г шалгах эсвэл нүүр хуудас руу буц.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-[#b8860b] text-white font-bold text-sm hover:bg-[#d4a017] transition-all hover:-translate-y-px shadow-sm hover:shadow-[0_4px_20px_rgba(184,134,11,.25)]"
          >
            ← Нүүр хуудас
          </Link>
          <Link
            href="/courses"
            className="px-6 py-3 rounded-xl border border-[rgba(184,134,11,.12)] text-[#7f8c8d] text-sm hover:border-[#b8860b] hover:text-[#b8860b] transition-all"
          >
            Сургалтууд
          </Link>
        </div>
      </div>
    </div>
  );
}
