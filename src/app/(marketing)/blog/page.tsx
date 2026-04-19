import { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Блог — ISO стандарт, аудит, менежмент",
  description: "ISO стандарт, аудит, чанар менежмент, байгаль орчны менежмент зэрэг сэдэвтэй нийтлэлүүд.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      category: true,
      author: true,
      readTime: true,
      featured: true,
      coverImage: true,
      createdAt: true,
    },
  });

  const featured = posts.filter((p) => p.featured);
  const rest = posts.filter((p) => !p.featured);

  return (
    <div className="max-w-[1240px] mx-auto px-10 py-14">
      <div className="text-center mb-14">
        <div className="font-mono text-xs text-[#b8860b] uppercase tracking-widest mb-3 flex items-center justify-center gap-2">
          <span className="w-5 h-0.5 bg-[#b8860b]" />
          Блог
          <span className="w-5 h-0.5 bg-[#b8860b]" />
        </div>
        <h1 className="font-serif text-4xl font-bold text-[#0f1923] mb-4">
          Мэдлэг, мэдээлэл
        </h1>
        <p className="text-[#7f8c8d] max-w-lg mx-auto">
          ISO стандарт, аудит, менежмент зэрэг сэдэвтэй нийтлэлүүд
        </p>
      </div>

      {posts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-[#7f8c8d]">Одоогоор нийтлэл байхгүй байна.</p>
        </div>
      )}

      {/* Featured */}
      {featured.length > 0 && (
        <div className="grid grid-cols-2 gap-6 mb-12">
          {featured.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group bg-white rounded-2xl border border-[rgba(184,134,11,.12)] overflow-hidden hover:shadow-[0_8px_40px_rgba(184,134,11,.1)] transition-all hover:-translate-y-0.5"
            >
              <div className="bg-gradient-to-br from-[#0f1923] to-[#142332] p-8 min-h-[200px] flex flex-col justify-end">
                <span className="text-xs font-semibold text-[#b8860b] uppercase tracking-wider">
                  {post.category}
                </span>
                <h2 className="font-serif text-2xl font-bold text-white mt-2 leading-snug group-hover:text-[#b8860b] transition-colors">
                  {post.title}
                </h2>
              </div>
              <div className="p-6">
                <p className="text-sm text-[#7f8c8d] leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-[#7f8c8d]">
                  <span>{post.author}</span>
                  <div className="flex gap-3">
                    <span>{formatDate(post.createdAt)}</span>
                    <span>{post.readTime} мин</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* All posts grid */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-5">
        {rest.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-6 hover:shadow-[0_4px_20px_rgba(184,134,11,.08)] transition-all hover:-translate-y-0.5 group"
          >
            <span className="text-xs font-semibold text-[#b8860b] uppercase tracking-wider">
              {post.category}
            </span>
            <h3 className="font-bold text-[#0f1923] text-base mt-2 mb-2 leading-snug group-hover:text-[#b8860b] transition-colors">
              {post.title}
            </h3>
            <p className="text-sm text-[#7f8c8d] leading-relaxed mb-4 line-clamp-2">
              {post.excerpt}
            </p>
            <div className="flex items-center justify-between text-xs text-[#7f8c8d]">
              <span>{post.author}</span>
              <span>{post.readTime} мин</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Newsletter CTA */}
      <div className="mt-16 bg-gradient-to-r from-[#0f1923] to-[#142332] rounded-2xl p-10 text-center">
        <h2 className="font-serif text-2xl font-bold text-white mb-3">
          Шинэ нийтлэл авмаар байна уу?
        </h2>
        <p className="text-white/50 mb-6 max-w-md mx-auto">
          Бүргүүлээд шинэ сургалт, нийтлэл, хямдралын мэдээлэл авна.
        </p>
        <Link
          href="/#footer"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#b8860b] text-white font-bold text-sm hover:bg-[#d4a017] transition-all"
        >
          Newsletter бүргүүлэх →
        </Link>
      </div>
    </div>
  );
}
