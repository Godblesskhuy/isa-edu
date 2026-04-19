import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Бидний тухай" };

const milestones = [
  { year: "2017", event: "ISA — Олон Улсын Стандартын Академи үүсгэн байгуулагдлаа" },
  { year: "2018", event: "ISO 9001, 14001, 45001 сургалтууд эхлэв" },
  { year: "2019", event: "IRCA бүртгэлтэй Lead Auditor сургалт нэвтрүүллээ" },
  { year: "2020", event: "E-Learning платформ хөгжүүллээ" },
  { year: "2021", event: "2,000+ суралцагчтой боллоо" },
  { year: "2023", event: "ISO 27001 (Мэдээллийн аюулгүй байдал) сургалт нэвтрүүллээ" },
  { year: "2025", event: "Шинэчлэгдсэн premium платформ хөгжүүллээ" },
];

const team = [
  {
    name: "Д. Батбаяр",
    title: "Гүйцэтгэх захирал",
    desc: "Туршлагатай аудитор, ISO 9001, 14001, 45001 менежер",
  },
  {
    name: "Г. Оюунгэрэл",
    title: "Техникийн дарга",
    desc: "IRCA бүртгэлтэй Lead Auditor, мэргэжлийн сургагч",
  },
  {
    name: "Б. Сарангэрэл",
    title: "Сургагч багш",
    desc: "ISO 22000, HACCP мэргэшилтэй аудитор",
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-[1240px] mx-auto px-10 py-14">
      {/* Hero */}
      <div className="text-center mb-16">
        <div className="font-mono text-xs text-[#b8860b] uppercase tracking-widest mb-3 flex items-center justify-center gap-2">
          <span className="w-5 h-0.5 bg-[#b8860b]" />
          Бидний тухай
          <span className="w-5 h-0.5 bg-[#b8860b]" />
        </div>
        <h1 className="font-serif text-4xl font-bold text-[#0f1923] mb-6">
          Бидний даалгавар
        </h1>
        <p className="text-[#7f8c8d] max-w-2xl mx-auto leading-relaxed text-lg">
          ISA нь 2017 оноос хойш Монгол Улсын хэмжээнд олон улсад
          хүлээн зөвшөөрөгдсөн ISO стандартын сертификат сургалтуудыг
          зохион байгуулж, мэргэжлийн ур чадварыг дээшлүүлэх,
          карьераа шинэ түвшинд гаргахад туслахад зориулсан.
        </p>
      </div>

      {/* Mission */}
      <div className="grid grid-cols-3 gap-6 mb-16">
        {[
          { title: "Чанар", desc: "Бүх сургалтууд нь олон улсын стандартад нийцсэн, практик чадвар өгдөг.", icon: "🏆" },
          { title: "Мэдлэг", desc: "Сургалт болгон нь мэргэжилтнүүдийн бэлдсэн контент, үнэ цэнэтэй мэдлэг өгдөг.", icon: "📚" },
          { title: "Ур чадвар", desc: "Сертификат авсны дараа ажилд орсон туршлагатай хүмүүсийн хувьд практик хэрэглээтэй.", icon: "💪" },
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-7 text-center">
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="font-serif text-xl font-bold text-[#0f1923] mb-2">{item.title}</h3>
            <p className="text-sm text-[#7f8c8d] leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="mb-16">
        <h2 className="font-serif text-2xl font-bold text-[#0f1923] mb-8 text-center">
          Түүх
        </h2>
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-[rgba(184,134,11,.12)]" />
          <div className="space-y-8">
            {milestones.map((m, i) => (
              <div key={i} className={`flex items-center gap-8 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                <div className="flex-1 text-right">
                  {i % 2 === 0 && <div className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-4 inline-block text-left shadow-sm">
                    <div className="font-mono text-xs text-[#b8860b] font-bold">{m.year}</div>
                    <div className="text-sm text-[#2c3e50]">{m.event}</div>
                  </div>}
                </div>
                <div className="w-3 h-3 rounded-full bg-[#b8860b] border-4 border-[#faf8f4] z-10 flex-shrink-0" />
                <div className="flex-1">
                  {i % 2 !== 0 && <div className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-4 inline-block shadow-sm">
                    <div className="font-mono text-xs text-[#b8860b] font-bold">{m.year}</div>
                    <div className="text-sm text-[#2c3e50]">{m.event}</div>
                  </div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="mb-16">
        <h2 className="font-serif text-2xl font-bold text-[#0f1923] mb-8 text-center">
          Удирдлага
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {team.map((member, i) => (
            <div key={i} className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-7 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#b8860b] to-[#d4a017] mx-auto mb-4 flex items-center justify-center text-white text-xl font-serif font-bold">
                {member.name.charAt(0)}
              </div>
              <h3 className="font-bold text-[#0f1923] mb-0.5">{member.name}</h3>
              <div className="text-xs text-[#b8860b] font-semibold mb-2">{member.title}</div>
              <p className="text-xs text-[#7f8c8d]">{member.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center bg-[#0f1923] rounded-2xl p-12">
        <h2 className="font-serif text-3xl font-bold text-white mb-4">
          Сургалтаа <span className="text-[#b8860b]">эхлүүлэх</span> Ready?
        </h2>
        <p className="text-white/50 mb-8 max-w-md mx-auto">
          2,400+ төгсөгчийн нэг болж, мэргэжлээ дээшлүүлээрэй.
        </p>
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#b8860b] text-white font-bold hover:bg-[#d4a017] transition-all"
        >
          Сургалтууд → үзэх
        </Link>
      </div>
    </div>
  );
}
