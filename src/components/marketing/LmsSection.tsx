import Link from "next/link";

const features = [
  {
    icon: "🎥",
    title: "HD видео хичээлүүд",
    desc: "Мэргэжилтнүүдийн бэлдсэн чанартай видео контент",
  },
  {
    icon: "📝",
    title: "Онлайн шалгалт",
    desc: "Хичээл бүрийн дараах шалгалтаар мэдлэгээ батлуул",
  },
  {
    icon: "📜",
    title: "Цахим сертификат",
    desc: "Дуусгасны дараа олон улсын сертификат автоматаар олгоно",
  },
  {
    icon: "💬",
    title: "Мэргэжилтний зөвлөгөө",
    desc: "Хичээлийн явцад багшаас асуулт асуух боломж",
  },
  {
    icon: "📱",
    title: "Утас, таблет, компьютер",
    desc: "Аль ч төхөөрөмжөөс хандах боломжтой",
  },
];

export function LmsSection() {
  return (
    <section
      className="py-20 px-10 bg-gradient-to-b from-[#f5f1ea] to-[#faf8f4]"
      id="lms"
    >
      <div className="max-w-[1240px] mx-auto grid grid-cols-2 gap-14 items-center">
        {/* Left */}
        <div>
          <div className="font-mono text-xs text-[#b8860b] uppercase tracking-widest mb-3 flex items-center gap-2">
            <span className="w-5 h-0.5 bg-[#b8860b]" />
            E-сургалт платформ
          </div>
          <h2 className="font-serif text-4xl font-bold text-[#0f1923] mb-5 leading-snug">
            Хаанаас ч, хэзээ ч
            <br />
            мэргэжлээ дээшлүүл
          </h2>
          <p className="text-[#7f8c8d] leading-loose mb-8">
            Бүх хичээлийг HD видео бичлэг хэлбэрээр үзэж, өөрийн хурдаар
            суралцаарай. Шалгалтаа амжилттай өгөөд сертификатаа цахимаар
            аваарай.
          </p>

          <div className="flex flex-col gap-4">
            {features.map((f, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[rgba(184,134,11,.07)] flex items-center justify-center text-lg flex-shrink-0">
                  {f.icon}
                </div>
                <div>
                  <div className="font-bold text-sm text-[#0f1923] mb-0.5">
                    {f.title}
                  </div>
                  <div className="text-xs text-[#7f8c8d] leading-relaxed">
                    {f.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-[#b8860b] text-white font-bold text-sm hover:bg-[#d4a017] transition-all hover:-translate-y-0.5"
            >
              Үнэгүй эхлэх →
            </Link>
          </div>
        </div>

        {/* Right — LMS Mockup */}
        <div>
          <div className="bg-white border border-[rgba(184,134,11,.12)] rounded-2xl overflow-hidden shadow-[0_2px_40px_rgba(15,25,35,.06)]">
            {/* Browser bar */}
            <div className="bg-[#0f1923] px-5 py-3 flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#e74c3c]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#f39c12]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#2ecc71]" />
              <span className="text-white/40 text-xs ml-3">
                e-learning.isa.edu.mn
              </span>
            </div>

            {/* Mockup body */}
            <div className="p-6">
              {/* Video thumbnail */}
              <div className="bg-gradient-to-br from-[#0f1923] to-[#142332] rounded-xl aspect-video flex items-center justify-center mb-4 relative">
                <div className="w-14 h-14 rounded-full bg-[#b8860b] flex items-center justify-center animate-pulse-gold cursor-pointer">
                  <div className="w-0 h-0 border-l-[18px] border-l-white border-t-[11px] border-t-transparent border-b-[11px] border-b-transparent ml-1" />
                </div>
                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/20 rounded-xl" />
              </div>

              {/* Lesson info */}
              <div className="font-bold text-sm text-[#0f1923] mb-1">
                Хичээл 4: Дотоод аудитын төлөвлөлт
              </div>
              <div className="text-xs text-[#7f8c8d] mb-4">
                ISO 9001:2015 Дотоод аудитор · Модуль 2
              </div>

              {/* Progress */}
              <div className="mt-3">
                <div className="h-1.5 bg-[#f5f1ea] rounded overflow-hidden">
                  <div
                    className="h-full bg-[#b8860b] rounded"
                    style={{ width: "68%" }}
                  />
                </div>
                <div className="flex justify-between text-xs text-[#7f8c8d] mt-1.5">
                  <span>68% дууссан </span>
                  <span>12/18 хичээл</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
