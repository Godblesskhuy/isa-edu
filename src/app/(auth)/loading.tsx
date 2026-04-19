export default function Loading() {
  return (
    <div className="min-h-screen bg-[#faf8f4] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-[0_2px_40px_rgba(15,25,35,.06)] p-8 animate-pulse">
          <div className="h-8 w-48 bg-[#b8860b]/10 rounded mx-auto mb-2" />
          <div className="h-4 w-64 bg-[#b8860b]/5 rounded mx-auto mb-8" />
          <div className="space-y-4">
            <div>
              <div className="h-3 w-24 bg-[#b8860b]/5 rounded mb-1.5" />
              <div className="h-11 bg-[#b8860b]/5 rounded-lg" />
            </div>
            <div>
              <div className="h-3 w-20 bg-[#b8860b]/5 rounded mb-1.5" />
              <div className="h-11 bg-[#b8860b]/5 rounded-lg" />
            </div>
            <div className="h-12 bg-[#b8860b]/10 rounded-lg mt-6" />
          </div>
        </div>
      </div>
    </div>
  );
}
