"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email: form.email,
      password: form.password,
      redirect: false,
    });

    if (result?.error) {
      setError("Имейл эсвэл нууц үг буруу байна.");
      setLoading(false);
    } else {
      router.push(callbackUrl);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-[0_2px_40px_rgba(15,25,35,.06)] p-8">
      <h1 className="font-serif text-2xl font-bold text-[#0f1923] mb-2 text-center">
        Нэвтрэх
      </h1>
      <p className="text-sm text-[#7f8c8d] text-center mb-8">
        Сургалтаа үргэлжлүүлэхийн тулд нэвтэрнэ үү
      </p>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg mb-5">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-[#0f1923] mb-1.5">
            Имейл
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="your@email.mn"
            className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b] transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0f1923] mb-1.5">
            Нууц үг
          </label>
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
            className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b] transition-colors"
          />
        </div>

        <div className="text-right">
          <Link
            href="/forgot-password"
            className="text-xs text-[#b8860b] hover:underline"
          >
            Нууц үг мартсан?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg bg-[#b8860b] text-white font-bold text-sm hover:bg-[#d4a017] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Нэвтэрч байна..." : "Нэвтрэх"}
        </button>
      </form>

      <p className="text-sm text-[#7f8c8d] text-center mt-6">
        Шинэ хэрэглэгч?{" "}
        <Link
          href="/register"
          className="text-[#b8860b] font-semibold hover:underline"
        >
          Бүртгүүлэх
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="bg-white rounded-2xl p-8"><div className="animate-pulse space-y-4"><div className="h-10 bg-gray-200 rounded" /><div className="h-10 bg-gray-200 rounded" /><div className="h-10 bg-[#b8860b]/20 rounded" /></div></div>}>
      <LoginForm />
    </Suspense>
  );
}
