import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { slug, published: true },
    select: { title: true, excerpt: true, category: true },
  });
  if (!post) return { title: "Нийтлэл олдсонгүй" };
  return {
    title: `${post.title} — ISA Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  const post = await prisma.blogPost.findUnique({
    where: { slug, published: true },
  });

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-10 py-20 text-center">
        <div className="text-6xl mb-6">📄</div>
        <h1 className="font-serif text-3xl font-bold text-[#0f1923] mb-4">
          Нийтлэл олдсонгүй
        </h1>
        <p className="text-[#7f8c8d] mb-8">
          Энэ URL-тэй нийтлэл байхгүй байна.
        </p>
        <Link
          href="/blog"
          className="px-6 py-3 rounded-lg bg-[#b8860b] text-white font-semibold text-sm hover:bg-[#d4a017] transition-all"
        >
          Блог руу буцах
        </Link>
      </div>
    );
  }

  // Fetch related posts (same category, excluding current)
  const relatedPosts = await prisma.blogPost.findMany({
    where: {
      published: true,
      category: post.category,
      NOT: { id: post.id },
    },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      category: true,
      author: true,
      readTime: true,
      createdAt: true,
    },
    take: 3,
  });

  return (
    <div className="max-w-3xl mx-auto px-10 py-14">
      {/* Breadcrumb */}
      <div className="text-xs text-[#7f8c8d] mb-8">
        <Link href="/blog" className="hover:text-[#b8860b]">Блог</Link>
        {" / "}
        <span className="text-[#b8860b]">{post.category}</span>
      </div>

      {/* Article */}
      <article>
        <span className="text-xs font-semibold text-[#b8860b] uppercase tracking-wider">
          {post.category}
        </span>
        <h1 className="font-serif text-3xl lg:text-4xl font-bold text-[#0f1923] mt-2 mb-4 leading-snug">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 text-sm text-[#7f8c8d] mb-8 pb-8 border-b border-[rgba(184,134,11,.12)]">
          <span className="font-semibold text-[#2c3e50]">{post.author}</span>
          <span>{formatDate(post.createdAt)}</span>
          <span>{post.readTime} мин унших</span>
        </div>

        <div className="prose prose-lg max-w-none text-[#2c3e50] leading-relaxed">
          {post.content.split("\n\n").map((paragraph, i) => {
            if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
              return (
                <h3 key={i} className="font-bold text-[#0f1923] text-xl mt-8 mb-3">
                  {paragraph.replace(/\*\*/g, "")}
                </h3>
              );
            }
            if (/^\d+\./.test(paragraph.trim())) {
              return (
                <div key={i} className="flex items-start gap-2 mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#b8860b] mt-2 flex-shrink-0" />
                  <p className="text-[#2c3e50]">{paragraph.replace(/^\d+\.\s*/, "")}</p>
                </div>
              );
            }
            return <p key={i} className="mb-4">{paragraph}</p>;
          })}
        </div>
      </article>

      {/* CTA */}
      <div className="mt-12 bg-[#faf8f4] rounded-2xl p-8 border border-[rgba(184,134,11,.12)]">
        <h3 className="font-serif text-xl font-bold text-[#0f1923] mb-2">
          🎓 Энэ сэдэвтэй сургалт
        </h3>
        <p className="text-sm text-[#7f8c8d] mb-4">
          Практик чадвар, сертификаттайгаар сур.
        </p>
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#b8860b] text-white font-semibold text-sm hover:bg-[#d4a017] transition-all"
        >
          Сургалт сонгох →
        </Link>
      </div>

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <div className="mt-16">
          <h2 className="font-serif text-xl font-bold text-[#0f1923] mb-6">
            {post.category} — бусад нийтлэлүүд
          </h2>
          <div className="grid gap-4">
            {relatedPosts.map((rp) => (
              <Link
                key={rp.id}
                href={`/blog/${rp.slug}`}
                className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-5 hover:shadow-[0_4px_20px_rgba(184,134,11,.08)] transition-all group"
              >
                <span className="text-xs font-semibold text-[#b8860b] uppercase tracking-wider">
                  {rp.category}
                </span>
                <h3 className="font-bold text-[#0f1923] text-base mt-1 mb-1 group-hover:text-[#b8860b] transition-colors">
                  {rp.title}
                </h3>
                <p className="text-sm text-[#7f8c8d] line-clamp-1">{rp.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
