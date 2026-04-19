export default function Loading() {
  return (
    <div className="min-h-screen bg-[#faf8f4] px-10 py-14">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-4 gap-5 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-6 animate-pulse">
              <div className="h-3 w-20 bg-[#b8860b]/10 rounded mb-3" />
              <div className="h-8 w-12 bg-[#b8860b]/10 rounded" />
            </div>
          ))}
        </div>
        <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] overflow-hidden animate-pulse">
          <div className="px-6 py-4 border-b border-[rgba(184,134,11,.08)]">
            <div className="h-5 w-32 bg-[#b8860b]/10 rounded" />
          </div>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="px-6 py-4 border-b border-[rgba(184,134,11,.06)] last:border-0 flex gap-4">
              <div className="h-4 flex-1 bg-[#b8860b]/5 rounded" />
              <div className="h-4 w-32 bg-[#b8860b]/5 rounded" />
              <div className="h-4 w-24 bg-[#b8860b]/5 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
