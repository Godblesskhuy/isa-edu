// Loading skeleton for the marketing route group
export default function Loading() {
  return (
    <div className="min-h-screen bg-[#faf8f4] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-[#b8860b]/10 animate-pulse flex items-center justify-center">
          <div className="w-6 h-6 rounded bg-[#b8860b]/40 animate-pulse" />
        </div>
        <p className="text-sm text-[#7f8c8d] animate-pulse">Ачаалж байна...</p>
      </div>
    </div>
  );
}
