import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Блог - Admin" };

export default async function AdminBlogPage() {
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-serif text-2xl font-bold text-[#0f1923]">Блог</h1>
        <Link
          href="/admin/blog/new"
          className="px-5 py-2.5 rounded-lg bg-[#b8860b] text-white font-semibold text-sm hover:bg-[#d4a017] transition-all"
        >
          + Шинэ нийтлэл
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="text-xs text-[#7f8c8d] border-b border-[rgba(184,134,11,.08)]">
              <th className="text-left px-6 py-3.5 font-medium">Гарчиг</th>
              <th className="text-left px-6 py-3.5 font-medium">Ангилал</th>
              <th className="text-left px-6 py-3.5 font-medium">Зохиогч</th>
              <th className="text-left px-6 py-3.5 font-medium">Featured</th>
              <th className="text-left px-6 py-3.5 font-medium">Нийтлэгдсэн</th>
              <th className="text-left px-6 py-3.5 font-medium">Огноо</th>
              <th className="text-left px-6 py-3.5 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {posts.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-sm text-[#7f8c8d]">
                  Нийтлэл байхгүй байна. + Шинэ нийтлэл товчийг дарж нэмнэ үү.
                </td>
              </tr>
            )}
            {posts.map((post) => (
              <tr
                key={post.id}
                className="border-b border-[rgba(184,134,11,.04)] hover:bg-[#faf8f4]"
              >
                <td className="px-6 py-4">
                  <div className="font-semibold text-sm text-[#0f1923] line-clamp-1 max-w-xs">
                    {post.title}
                  </div>
                  <div className="text-xs text-[#7f8c8d] mt-0.5 font-mono">
                    /{post.slug}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-semibold text-[#b8860b]">
                    {post.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-[#7f8c8d]">{post.author}</td>
                <td className="px-6 py-4">
                  {post.featured ? (
                    <span className="inline-block text-xs px-2.5 py-1 rounded-full font-semibold bg-yellow-100 text-yellow-700">
                      ⭐
                    </span>
                  ) : (
                    <span className="text-xs text-[#7f8c8d]">—</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  {post.published ? (
                    <span className="inline-block text-xs px-2.5 py-1 rounded-full font-semibold bg-green-100 text-green-700">
                      ✓ Тийм
                    </span>
                  ) : (
                    <span className="inline-block text-xs px-2.5 py-1 rounded-full font-semibold bg-gray-100 text-gray-500">
                      Ноорог
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-[#7f8c8d]">
                  {formatDate(post.createdAt)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-3">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs text-[#b8860b] hover:underline"
                    >
                      ↗
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {posts.length > 0 && (
        <p className="text-xs text-[#7f8c8d] mt-4">
          {posts.filter((p) => p.published).length} нийтлэгдсэн / {posts.filter((p) => !p.published).length} ноорог
        </p>
      )}
    </div>
  );
}
