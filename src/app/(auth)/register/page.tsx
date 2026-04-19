"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Нууц үг таарсан байх ёстой.");
      return;
    }

    if (form.password.length < 8) {
      setError("Нууц үг дор хаяж 8 тэмдэгт байх ёстой.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Бүртгэл амжилтгүй");
        setLoading(false);
        return;
      }

      // Auto sign in
      await signIn("credentials", {
        email: form.email,
        password: form.password,
        redirect: false,
      });

      router.push("/dashboard");
    } catch (err) {
      setError("Системийн алдаа гарлаа.");
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-[0_2px_40px_rgba(15,25,35,.06)] p-8">
      <h1 className="font-serif text-2xl font-bold text-[#0f1923] mb-2 text-center">
        Бүртгүүлэх
      </h1>
      <p className="text-sm text-[#7f8c8d] text-center mb-8">
        Шинэ данс үүсгээд сургалтаа эхлээрэй
      </p>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg mb-5">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-[#0f1923] mb-1.5">
            Бүтэн нэр <span className="text-[#b8860b]">*</span>
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Батболд Ганбаатар"
            className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b] transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0f1923] mb-1.5">
            Имейл <span className="text-[#b8860b]">*</span>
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
            Утасны дугаар
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="99119911"
            className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b] transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0f1923] mb-1.5">
            Нууц үг <span className="text-[#b8860b]">*</span>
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

        <div>
          <label className="block text-sm font-semibold text-[#0f1923] mb-1.5">
            Нууц үг давтах <span className="text-[#b8860b]">*</span>
          </label>
          <input
            type="password"
            required
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
            placeholder="••••••••"
            className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b] transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg bg-[#b8860b] text-white font-bold text-sm hover:bg-[#d4a017] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Бүртгэж байна..." : "Бүртгүүлэх"}
        </button>
      </form>

      <p className="text-sm text-[#7f8c8d] text-center mt-6">
        Аль хэдийн бүртгэлтэй юу?{" "}
        <Link
          href="/login"
          className="text-[#b8860b] font-semibold hover:underline"
        >
          Нэвтрэх
        </Link>
      </p>
    </div>
  );
}
