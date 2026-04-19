const services = [
  {
    icon: "🎯",
    title: "Менторшип хөтөлбөр",
    desc: "Туршлагатай аудиторуудаас биечлэн зөвлөгөө авч, мэргэжлийн хөгжлөө удирдуулаарай.",
  },
  {
    icon: "🔍",
    title: "Зөвлөх үйлчилгээ",
    desc: "Байгууллагынхаа менежментийн тогтолцоог ISO стандартад нийцүүлэх зөвлөгөө.",
  },
  {
    icon: "✈️",
    title: "Гадаад сургалт & аялал",
    desc: "Олон улсын сургалт, семинар, бага хурлуудад оролцох боломж.",
  },
];

export function MentorGrid() {
  return (
    <section className="px-10 py-20 max-w-[1240px] mx-auto" id="mentor">
      <div className="text-center mb-12">
        <div className="font-mono text-xs text-[#b8860b] uppercase tracking-widest mb-2 flex items-center gap-2 justify-center">
          <span className="w-5 h-0.5 bg-[#b8860b]" />
          Үйлчилгээ
          <span className="w-5 h-0.5 bg-[#b8860b]" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-[#0f1923]">
          Сургалтаас гадна
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-white border border-[rgba(184,134,11,.12)] rounded-2xl p-8 text-center transition-all hover:shadow-[0_2px_40px_rgba(15,25,35,.06)] hover:-translate-y-1"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[rgba(184,134,11,.08)] to-[rgba(184,134,11,.02)] flex items-center justify-center text-2xl mx-auto mb-4">
              {s.icon}
            </div>
            <h3 className="font-bold text-base text-[#0f1923] mb-2">{s.title}</h3>
            <p className="text-sm text-[#7f8c8d] leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
