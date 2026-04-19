import { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ном, гарын авлага — ISO стандарт",
  description: "ISO стандартын гарын авлага, ном, бүх төрлийн лавлах материал.",
};

export default async function BooksPage() {
  const books = await prisma.book.findMany({
    where: { active: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-[1240px] mx-auto px-10 py-14">
      <div className="text-center mb-14">
        <div className="font-mono text-xs text-[#b8860b] uppercase tracking-widest mb-3 flex items-center justify-center gap-2">
          <span className="w-5 h-0.5 bg-[#b8860b]" />
          ISA Store
          <span className="w-5 h-0.5 bg-[#b8860b]" />
        </div>
        <h1 className="font-serif text-4xl font-bold text-[#0f1923] mb-4">
          Ном, гарын авлага
        </h1>
        <p className="text-[#7f8c8d] max-w-lg mx-auto">
          Олон улсын стандартын гарын авлага, ном, лавлах материал
        </p>
      </div>

      {books.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-6">📚</div>
          <h2 className="font-serif text-2xl font-bold text-[#0f1923] mb-3">
            Шинээр нэмэгдэнэ
          </h2>
          <p className="text-[#7f8c8d] mb-8">
            Гарын авлага, номууд удахгүй нэмэгдэнэ.
          </p>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#b8860b] text-white font-bold text-sm hover:bg-[#d4a017] transition-all"
          >
            Сургалт сонгох →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
          {books.map((book) => (
            <div
              key={book.id}
              className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] overflow-hidden hover:shadow-[0_8px_40px_rgba(184,134,11,.1)] transition-all hover:-translate-y-0.5 group"
            >
              {/* Cover */}
              <div className="bg-gradient-to-br from-[#0f1923] to-[#142332] aspect-[3/4] flex items-center justify-center overflow-hidden">
                {book.coverImage ? (
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                  />
                ) : (
                  <div className="text-6xl">📖</div>
                )}
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="font-bold text-[#0f1923] text-base mb-2 leading-snug group-hover:text-[#b8860b] transition-colors">
                  {book.title}
                </h3>
                <p className="text-sm text-[#7f8c8d] leading-relaxed mb-4 line-clamp-3">
                  {book.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl font-bold text-[#b8860b]">
                    {formatPrice(book.price)}
                  </span>
                  {book.orderUrl ? (
                    <a
                      href={book.orderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-lg bg-[#b8860b] text-white font-bold text-sm hover:bg-[#d4a017] transition-all hover:-translate-y-px shadow-sm"
                    >
                      Захиалах →
                    </a>
                  ) : (
                    <Link
                      href={`/books/${book.id}`}
                      className="px-5 py-2.5 rounded-lg bg-[#b8860b] text-white font-bold text-sm hover:bg-[#d4a017] transition-all hover:-translate-y-px shadow-sm"
                    >
                      Дэлгэрэнгүй →
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CTA */}
      <div className="mt-16 bg-gradient-to-r from-[#0f1923] to-[#142332] rounded-2xl p-10 text-center">
        <h2 className="font-serif text-2xl font-bold text-white mb-3">
          Байгууллагад зориулсан сургалт
        </h2>
        <p className="text-white/50 mb-6 max-w-md mx-auto">
          Таны баг хүмүүнст онлайн эсвэл цахимаар сургалт өгөх боломжтой.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#b8860b] text-white font-bold text-sm hover:bg-[#d4a017] transition-all"
        >
          Байгууллагын сургалт →
        </Link>
      </div>
    </div>
  );
}
