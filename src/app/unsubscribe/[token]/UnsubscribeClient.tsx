"use client";

import { useState } from "react";
import Link from "next/link";

export function UnsubscribeClient({ token }: { token: string }) {
  const [status, setStatus] = useState<"loading" | "confirm" | "done">("loading");
  const [email, setEmail] = useState("");

  const handleUnsubscribe = async () => {
    const res = await fetch(`/api/subscribers/${token}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "unsubscribe" }),
    });

    if (res.ok) {
      setStatus("done");
    }
  };

  if (status === "done") {
    return (
      <div className="min-h-screen bg-[#faf8f4] flex items-center justify-center p-6">
        <div className="max-w-sm w-full text-center">
          <div className="w-20 h-20 rounded-full bg-red-50 mx-auto mb-6 flex items-center justify-center text-4xl">
            ✓
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#0f1923] mb-2">
            Бүртгэлээс гарлаа
          </h1>
          <p className="text-sm text-[#7f8c8d] mb-8">
            Та манай мэдээллийн жагсаалтаас гарлаа. Таны хүсэлтийг хүлээн авлаа.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#b8860b] text-white font-semibold text-sm hover:bg-[#d4a017] transition-all"
          >
            ISA вэбсайт руу буцах
          </Link>
        </div>
      </div>
    );
  }

  if (status === "confirm") {
    return (
      <div className="min-h-screen bg-[#faf8f4] flex items-center justify-center p-6">
        <div className="max-w-sm w-full text-center">
          <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] shadow-[0_2px_40px_rgba(15,25,35,.06)] p-10">
            <div className="text-4xl mb-4">📭</div>
            <h1 className="font-serif text-2xl font-bold text-[#0f1923] mb-2">
              Бүртгэлээс гарахдаа итгэлтэй байна уу?
            </h1>
            <p className="text-sm text-[#7f8c8d] mb-8">
              Та манай мэдээллийн жагсаалтаас гарахаар байна. Ингэснээр шинэ
              сургалт, хямдралын мэдээлэл хүлээн авахаа больно.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleUnsubscribe}
                className="flex-1 py-3 rounded-lg bg-red-500 text-white font-semibold text-sm hover:bg-red-600 transition-all"
              >
                Тийм, гарах
              </button>
              <Link
                href="/"
                className="flex-1 py-3 rounded-lg border border-[rgba(184,134,11,.12)] text-[#7f8c8d] font-semibold text-sm hover:border-[#b8860b] hover:text-[#b8860b] transition-all"
              >
                Үгүй
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // loading / check token
  return (
    <div className="min-h-screen bg-[#faf8f4] flex items-center justify-center p-6">
      <div className="text-center">
        <div className="animate-pulse text-3xl mb-4">...</div>
        <p className="text-[#7f8c8d]">Шалгаж байна...</p>
      </div>
    </div>
  );
}
