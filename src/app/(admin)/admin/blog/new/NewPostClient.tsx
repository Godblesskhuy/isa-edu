"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewPostClient() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "ISO 9001",
    author: "",
    readTime: "5",
    featured: false,
    published: false,
    coverImage: "",
  });

  function handleTitleChange(value: string) {
    setForm((f) => ({ ...f, title: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const slug = form.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/--+/g, "-")
      .trim();

    const res = await fetch("/api/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        readTime: parseInt(form.readTime),
        slug,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setStatus("error");
      setErrorMsg(data.error || "Алдаа гарлаа.");
      return;
    }

    setStatus("success");
    setTimeout(() => router.push("/admin/blog"), 1200);
  }

  const categories = [
    "ISO 9001", "ISO 14001", "ISO 45001", "ISO 27001", "ISO 22000",
    "Аудит", "Карьер", "Чанарын менежмент", "Байгаль орчны менежмент", "Бусад",
  ];

  const slugPreview = form.title
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/--+/g, "-")
    .trim();

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => router.back()}
          className="text-sm text-[#7f8c8d] hover:text-[#b8860b] transition-colors"
        >
          ← Буцах
        </button>
        <h1 className="font-serif text-2xl font-bold text-[#0f1923]">Шинэ нийтлэл</h1>
      </div>

      <div className="max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-[#0f1923] mb-1.5">
              Гарчиг <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Нийтлэлийн гарчиг..."
              className="w-full px-4 py-2.5 rounded-lg border border-[rgba(184,134,11,.2)] text-sm text-[#0f1923] placeholder-[#7f8c8d] focus:outline-none focus:border-[#b8860b] focus:ring-1 focus:ring-[#b8860b]"
              required
            />
            {form.title && (
              <div className="mt-1 text-xs text-[#7f8c8d]">
                URL: <span className="font-mono text-[#b8860b]">/blog/{slugPreview || "..."}</span>
              </div>
            )}
          </div>

          {/* Category + Author + ReadTime */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#0f1923] mb-1.5">
                Ангилал <span className="text-red-500">*</span>
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-lg border border-[rgba(184,134,11,.2)] text-sm text-[#0f1923] focus:outline-none focus:border-[#b8860b]"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0f1923] mb-1.5">
                Зохиогч <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.author}
                onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
                placeholder="Нэр"
                className="w-full px-4 py-2.5 rounded-lg border border-[rgba(184,134,11,.2)] text-sm text-[#0f1923] placeholder-[#7f8c8d] focus:outline-none focus:border-[#b8860b]"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0f1923] mb-1.5">
                Унших хугацаа (мин)
              </label>
              <input
                type="number"
                min="1"
                max="120"
                value={form.readTime}
                onChange={(e) => setForm((f) => ({ ...f, readTime: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-lg border border-[rgba(184,134,11,.2)] text-sm text-[#0f1923] focus:outline-none focus:border-[#b8860b]"
              />
            </div>
          </div>

          {/* Excerpt */}
          <div>
            <label className="block text-sm font-semibold text-[#0f1923] mb-1.5">
              Түүврэл <span className="text-red-500">*</span>
            </label>
            <textarea
              value={form.excerpt}
              onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
              placeholder="Нийтлэлийн товч тайлбар (2-3 өгүүлбэр)..."
              rows={3}
              className="w-full px-4 py-2.5 rounded-lg border border-[rgba(184,134,11,.2)] text-sm text-[#0f1923] placeholder-[#7f8c8d] focus:outline-none focus:border-[#b8860b] focus:ring-1 focus:ring-[#b8860b] resize-none"
              required
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-semibold text-[#0f1923] mb-1.5">
              Агуулга <span className="text-red-500">*</span>
            </label>
            <div className="text-xs text-[#7f8c8d] mb-1.5">
              ** Гарчиг ** = heading. Догол мөр = paragraph. <code className="bg-[#faf8f4] px-1 rounded">1. Хариулт</code> = жагсаалт.
            </div>
            <textarea
              value={form.content}
              onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
              placeholder="Нийтлэлийн бүрэн агуулга..."
              rows={16}
              className="w-full px-4 py-2.5 rounded-lg border border-[rgba(184,134,11,.2)] text-sm text-[#0f1923] placeholder-[#7f8c8d] focus:outline-none focus:border-[#b8860b] focus:ring-1 focus:ring-[#b8860b] resize-none font-mono"
              required
            />
          </div>

          {/* Cover image */}
          <div>
            <label className="block text-sm font-semibold text-[#0f1923] mb-1.5">
              Cover зураг (URL)
            </label>
            <input
              type="url"
              value={form.coverImage}
              onChange={(e) => setForm((f) => ({ ...f, coverImage: e.target.value }))}
              placeholder="https://..."
              className="w-full px-4 py-2.5 rounded-lg border border-[rgba(184,134,11,.2)] text-sm text-[#0f1923] placeholder-[#7f8c8d] focus:outline-none focus:border-[#b8860b] focus:ring-1 focus:ring-[#b8860b]"
            />
          </div>

          {/* Toggles */}
          <div className="flex items-center gap-6 pt-2">
            <label className="flex items-center gap-3 cursor-pointer select-none">
              <div
                onClick={() => setForm((f) => ({ ...f, featured: !f.featured }))}
                className={`relative w-11 h-6 rounded-full transition-colors ${form.featured ? "bg-[#b8860b]" : "bg-[rgba(184,134,11,.2)]"}`}
              >
                <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${form.featured ? "translate-x-5" : "translate-x-0.5"}`} />
              </div>
              <span className="text-sm font-medium text-[#0f1923]">Featured</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer select-none">
              <div
                onClick={() => setForm((f) => ({ ...f, published: !f.published }))}
                className={`relative w-11 h-6 rounded-full transition-colors ${form.published ? "bg-green-500" : "bg-[rgba(184,134,11,.2)]"}`}
              >
                <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${form.published ? "translate-x-5" : "translate-x-0.5"}`} />
              </div>
              <span className="text-sm font-medium text-[#0f1923]">Нийтлэх</span>
            </label>
          </div>

          {form.published && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-sm text-amber-800">
              ⚠️ <strong>Нийтлэх</strong> товчийг дарахад бүх subscriber-ууд руу автоматаар email илгээгдэнэ.
            </div>
          )}

          {status === "error" && (
            <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700">
              {errorMsg}
            </div>
          )}

          {status === "success" && (
            <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-3 text-sm text-green-700">
              ✅ Нийтлэл амжилттай үүслээ! Admin руу буцж байна...
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="px-6 py-2.5 rounded-lg bg-[#b8860b] text-white font-semibold text-sm hover:bg-[#d4a017] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "submitting" ? "Илгээж байна..." : "Хадгалах"}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-2.5 rounded-lg border border-[rgba(184,134,11,.2)] text-[#7f8c8d] font-semibold text-sm hover:border-[#b8860b] hover:text-[#b8860b] transition-all"
            >
              Цуцлах
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
