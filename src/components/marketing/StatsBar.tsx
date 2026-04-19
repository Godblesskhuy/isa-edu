export function StatsBar() {
  const stats = [
    { number: "2,400+", label: "Нийт суралцагч" },
    { number: "800+", label: "Тэргүүлэх аудитор" },
    { number: "1,200+", label: "Дотоод аудитор" },
    { number: "30+", label: "Сургалтын чиглэл" },
  ];

  return (
    <div className="bg-[#0f1923] py-14 px-10 my-5">
      <div className="max-w-[1240px] mx-auto grid grid-cols-4 gap-8 text-center">
        {stats.map((stat, i) => (
          <div key={i} className="stat-item">
            <div className="font-serif text-4xl font-bold text-[#b8860b]">
              {stat.number}
            </div>
            <div className="text-sm text-white/50 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
