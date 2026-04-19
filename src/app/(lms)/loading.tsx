export default function Loading() {
  return (
    <div className="min-h-screen bg-[#faf8f4] px-10 py-14">
      <div className="max-w-6xl mx-auto">
        {/* Header skeleton */}
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-2">
            <div className="h-8 w-48 bg-white rounded-lg animate-pulse" />
            <div className="h-4 w-32 bg-white/50 rounded animate-pulse" />
          </div>
          <div className="h-10 w-40 bg-white rounded-lg animate-pulse" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-5 mb-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-6 animate-pulse">
              <div className="h-4 w-20 bg-[#b8860b]/10 rounded mb-3" />
              <div className="h-8 w-16 bg-[#b8860b]/10 rounded" />
            </div>
          ))}
        </div>

        {/* Course list skeleton */}
        <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] overflow-hidden">
          <div className="px-6 py-4 border-b border-[rgba(184,134,11,.08)]">
            <div className="h-5 w-32 bg-[#b8860b]/10 rounded animate-pulse" />
          </div>
          {[1, 2].map((i) => (
            <div key={i} className="px-6 py-5 border-b border-[rgba(184,134,11,.06)] last:border-0 flex items-center gap-4">
              <div className="w-24 h-16 bg-[#b8860b]/5 rounded-lg animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-48 bg-[#b8860b]/5 rounded animate-pulse" />
                <div className="h-3 w-32 bg-[#b8860b]/5 rounded animate-pulse" />
              </div>
              <div className="w-20 h-8 bg-[#b8860b]/5 rounded-lg animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
