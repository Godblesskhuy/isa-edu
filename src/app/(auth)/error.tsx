"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#faf8f4] flex items-center justify-center px-6">
      <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-10 max-w-sm w-full text-center">
        <div className="text-4xl mb-4">⚠️</div>
        <h2 className="font-serif text-xl font-bold text-[#0f1923] mb-3">
          Алдаа гарлаа
        </h2>
        <p className="text-[#7f8c8d] text-sm mb-5">
          {error.message || "Системийн алдаа гарлаа."}
        </p>
        <button
          onClick={reset}
          className="w-full py-3 rounded-xl bg-[#b8860b] text-white font-bold text-sm hover:bg-[#d4a017] transition-all mb-3"
        >
          Дахин оролдох
        </button>
        <a href="/login" className="text-sm text-[#b8860b] hover:underline">
          Нэвтрэх рүү буцах
        </a>
      </div>
    </div>
  );
}
