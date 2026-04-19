import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Үнийн санал" };

const pricingPlans = [
  {
    title: "Хувь хүн",
    price: "450,000₮",
    desc: "Нэг сургалт",
    features: [
      "Бүх HD видео хичээлүүд",
      "Онлайн шалгалт",
      "Цахим сертификат",
      "Багштай зөвлөгөө",
      "12 сар хандах эрх",
    ],
    color: "#b8860b",
    cta: "Сургалт сонгох",
    href: "/courses",
  },
  {
    title: "Байгууллага",
    price: "Хүсэлтээр",
    desc: "3+ хүн → автоматаар хямдрал",
    features: [
      "Бүх сургалтууд",
      "Түнш байгууллага үйлчилгээ",
      "Блэнд сургалт",
      "Зөвлөх үйлчилгээ",
      "Доголдолгүй хандах эрх",
    ],
    color: "#0f1923",
    cta: "Үнийн санал авах",
    href: "/contact",
    featured: true,
  },
  {
    title: "IRCA Сертификат",
    price: "750,000₮",
    desc: "Lead Auditor",
    features: [
      "IRCA бүртгэлтэй",
      "Олон улсын хүлээн зөвшөөрөлтэй",
      "Бүх модулиуд",
      "Түнш шалгалт",
      "QR кодтой гэрчилгээ",
    ],
    color: "#8e44ad",
    cta: "Бүртгүүлэх",
    href: "/register",
  },
];

const groupDiscounts = [
  { count: "3-5", discount: "10%", label: "Багаар (3-5 хүн)" },
  { count: "6-10", discount: "15%", label: "Дундах (6-10 хүн)" },
  { count: "11+", discount: "25%", label: "Том (11+ хүн)" },
];

export default function PricingPage() {
  return (
    <div className="max-w-[1240px] mx-auto px-10 py-16">
      <div className="text-center mb-14">
        <div className="font-mono text-xs text-[#b8860b] uppercase tracking-widest mb-3 flex items-center justify-center gap-2">
          <span className="w-5 h-0.5 bg-[#b8860b]" />
          Үнийн мэдээлэл
          <span className="w-5 h-0.5 bg-[#b8860b]" />
        </div>
        <h1 className="font-serif text-4xl font-bold text-[#0f1923] mb-4">
          Сургалтын үнэ
        </h1>
        <p className="text-[#7f8c8d] max-w-lg mx-auto">
          Бүх үнэ төгрөгөөр. Нэхэмжлэх, купон, байгууллагын хямдрал бүгд дэмжигдсэн.
        </p>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-3 gap-6 mb-16">
        {pricingPlans.map((plan, i) => (
          <div
            key={i}
            className={`rounded-2xl border p-8 relative ${
              plan.featured
                ? "border-[#b8860b] shadow-[0_8px_40px_rgba(184,134,11,.12)]"
                : "border-[rgba(184,134,11,.12)] bg-white"
            }`}
          >
            {plan.featured && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#b8860b] text-white text-xs font-bold rounded-full">
                Түнш сонголт
              </div>
            )}
            <div
              className="w-3 h-3 rounded-full mb-4"
              style={{ backgroundColor: plan.color }}
            />
            <h3 className="font-bold text-lg text-[#0f1923] mb-1">{plan.title}</h3>
            <p className="text-sm text-[#7f8c8d] mb-4">{plan.desc}</p>
            <div
              className="font-serif text-3xl font-bold mb-6"
              style={{ color: plan.color }}
            >
              {plan.price}
            </div>
            <ul className="space-y-3 mb-8">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-center gap-2 text-sm text-[#2c3e50]">
                  <span style={{ color: plan.color }}>✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href={plan.href}
              className="block text-center py-3 rounded-lg font-bold text-sm transition-all"
              style={{
                backgroundColor: plan.color,
                color: "#ffffff",
              }}
            >
              {plan.cta} →
            </Link>
          </div>
        ))}
      </div>

      {/* Group discounts */}
      <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-8 mb-10">
        <h2 className="font-serif text-2xl font-bold text-[#0f1923] mb-6 text-center">
          Багаар суралцах хямдрал
        </h2>
        <div className="grid grid-cols-3 gap-6 text-center">
          {groupDiscounts.map((d, i) => (
            <div key={i} className="bg-[#faf8f4] rounded-xl p-6">
              <div className="font-serif text-3xl font-bold text-[#b8860b] mb-1">
                {d.discount}
              </div>
              <div className="text-sm font-semibold text-[#0f1923]">{d.label}</div>
              <div className="text-xs text-[#7f8c8d] mt-1">{d.count} хүн</div>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-[#7f8c8d] mt-6">
          💡 3+ хүн суралцахаар checkout дээр автоматаар хямдрал тооцогдоно.
        </p>
      </div>

      {/* FAQ */}
      <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-8">
        <h2 className="font-serif text-2xl font-bold text-[#0f1923] mb-6 text-center">
          Түгээмэл асуултууд
        </h2>
        <div className="space-y-4 max-w-2xl mx-auto">
          {[
            {
              q: "Сертификат ямар хүчинтэй вэ?",
              a: "Олон улсад хүлээн зөвшөөрөгдсөн ISO сертификат үүсгэгдэнэ. IRCA бүртгэлтэй сургалтуудын сертификат олон улсын хүлээн зөвшөөрөлтэй.",
            },
            {
              q: "Төлбөр яаж төлөх вэ?",
              a: "Qpay Mongolia QR код эсвэл төлбөрийн линкээр төлөх боломжтой. Байгууллагууд bank transfer, invoice-ээр төлөх боломжтой.",
            },
            {
              q: "Сагс хоосон болон дахин хандах үед яах вэ?",
              a: "Төлбөр төлөгдсөн захиалгын хүсэлтийг info@isa.edu.mn эсвэл 7711-9218 утсаар илгээнэ үү.",
            },
            {
              q: "Сертификат PDF файл хэлбэрээр байх уу?",
              a: "Тийм. Шалгалт амжилттай өнгөрсний дараа PDF сертификат автоматаар имейлээр илгээгдэнэ.",
            },
          ].map((faq, i) => (
            <div key={i} className="border-b border-[rgba(184,134,11,.08)] pb-4 last:border-0">
              <h4 className="font-semibold text-[#0f1923] text-sm mb-1">{faq.q}</h4>
              <p className="text-sm text-[#7f8c8d] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
