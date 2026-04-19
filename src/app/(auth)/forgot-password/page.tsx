"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="bg-white rounded-2xl shadow-[0_2px_40px_rgba(15,25,35,.06)] p-10 text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 mx-auto mb-6 flex items-center justify-center text-4xl text-green-600">
          ✓
        </div>
        <h1 className="font-serif text-2xl font-bold text-[#0f1923] mb-3">
          Илгээгдлээ!
        </h1>
        <p className="text-[#7f8c8d] mb-6 max-w-sm mx-auto">
          <strong>{email}</strong> хаягт нууц үг сэргээх линк илгээгдлээ.
          Имейлээ шалгаж, 30 минутын дотор линкээр орно уу.
        </p>
        <Link
          href="/login"
          className="text-[#b8860b] font-semibold text-sm hover:underline"
        >
          Нэвтрэх хуудас руу буцах
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-[0_2px_40px_rgba(15,25,35,.06)] p-8">
      <h1 className="font-serif text-2xl font-bold text-[#0f1923] mb-2 text-center">
        Нууц үг мартсан
      </h1>
      <p className="text-sm text-[#7f8c8d] text-center mb-8">
        Имейлээ оруулбал нууц үг сэргээх линк явуулна.
      </p>

      {status === "error" && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg mb-5">
          Имейл олдсонгүй эсвэл алдаа гарлаа.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-[#0f1923] mb-1.5">
            Бүртгэлтэй имейл
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.mn"
            className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b] transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full py-3 rounded-lg bg-[#b8860b] text-white font-bold text-sm hover:bg-[#d4a017] transition-all disabled:opacity-50"
        >
          {status === "loading" ? "Илгээж байна..." : "Линк илгээх"}
        </button>
      </form>

      <p className="text-sm text-[#7f8c8d] text-center mt-6">
        <Link href="/login" className="text-[#b8860b] font-semibold hover:underline">
          Нэвтрэх рүү буцах
        </Link>
      </p>
    </div>
  );
}
