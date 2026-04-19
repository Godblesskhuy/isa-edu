export default function Loading() {
  return (
    <div className="min-h-screen bg-[#faf8f4] flex items-center justify-center px-10">
      <div className="max-w-xl w-full animate-pulse">
        <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-8">
          <div className="h-6 w-40 bg-[#b8860b]/10 rounded mb-6" />
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-[#faf8f4] rounded-xl">
                <div className="w-16 h-12 bg-[#b8860b]/5 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-40 bg-[#b8860b]/5 rounded" />
                  <div className="h-3 w-24 bg-[#b8860b]/5 rounded" />
                </div>
                <div className="h-5 w-16 bg-[#b8860b]/5 rounded" />
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-[rgba(184,134,11,.08)]">
            <div className="flex justify-between mb-2">
              <div className="h-4 w-24 bg-[#b8860b]/5 rounded" />
              <div className="h-4 w-20 bg-[#b8860b]/5 rounded" />
            </div>
            <div className="h-8 w-24 bg-[#b8860b]/10 rounded ml-auto" />
          </div>
          <div className="mt-6 h-14 bg-[#b8860b]/10 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
