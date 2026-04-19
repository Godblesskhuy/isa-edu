"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#faf8f4] flex items-center justify-center px-10">
      <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-10 max-w-md w-full text-center">
        <div className="text-5xl mb-6">⚠️</div>
        <h1 className="font-serif text-2xl font-bold text-[#0f1923] mb-3">
          Алдаа гарлаа
        </h1>
        <p className="text-[#7f8c8d] mb-6 text-sm">
          {error.message || "Ямар нэгэн алдаа гарлаа. Дахин оролдоно уу."}
        </p>
        <button
          onClick={reset}
          className="px-6 py-3 rounded-xl bg-[#b8860b] text-white font-bold text-sm hover:bg-[#d4a017] transition-all"
        >
          Дахин оролдох
        </button>
        <a
          href="/"
          className="block mt-3 text-sm text-[#b8860b] hover:underline"
        >
          Нүүр хуудас руу буцах
        </a>
      </div>
    </div>
  );
}
