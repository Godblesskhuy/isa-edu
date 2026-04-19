import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/marketing/TopBar";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { formatDate } from "@/lib/utils";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Гэрчилгээ баталгаажуулалт",
};

interface Props {
  params: Promise<{ certificateNo: string }>;
}

export default async function VerifyPage({ params }: Props) {
  const { certificateNo } = await params;
  const certificate = await prisma.certificate.findUnique({
    where: { certificateNo },
    include: {
      user: { select: { name: true } },
      course: { select: { title: true, isoStandard: true } },
    },
  });

  const isValid = !!certificate;

  return (
    <>
      <TopBar />
      <Navbar />
      <div className="min-h-screen bg-[#faf8f4] flex items-center justify-center p-6">
        <div className="max-w-md w-full">
          <div
            className={`rounded-2xl border-2 p-10 text-center ${
              isValid
                ? "border-green-400 bg-green-50"
                : "border-red-300 bg-red-50"
            }`}
          >
            {/* Icon */}
            <div
              className={`w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-5xl ${
                isValid ? "bg-green-100 text-green-600" : "bg-red-100 text-red-500"
              }`}
            >
              {isValid ? "✓" : "✗"}
            </div>

            <h1 className="font-serif text-2xl font-bold text-[#0f1923] mb-2">
              {isValid ? "Гэрчилгээ баталгаажсан" : "Гэрчилгээ олдсонгүй"}
            </h1>

            <p
              className={`text-sm mb-8 ${
                isValid ? "text-green-700" : "text-red-700"
              }`}
            >
              {isValid
                ? "Энэ гэрчилгээ ISA-ийн албан ёсны бүртгэлтэй гэрчилгээ болно."
                : "Энэ гэрчилгээний дугаартай гэрчилгээ манай системд бүртгэгдээгүй байна."}
            </p>

            {isValid && (
              <div className="bg-white rounded-xl p-5 text-left space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-[#7f8c8d]">Гэрчилгээний дугаар</span>
                  <span className="font-mono font-bold text-[#0f1923]">
                    {certificate!.certificateNo}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#7f8c8d]">Суралцагч</span>
                  <span className="font-semibold text-[#0f1923]">
                    {certificate!.user.name}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#7f8c8d]">Сургалт</span>
                  <span className="font-semibold text-[#0f1923]">
                    {certificate!.course.title}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#7f8c8d]">Стандарт</span>
                  <span className="font-semibold text-[#0f1923]">
                    {certificate!.course.isoStandard}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#7f8c8d]">Огноо</span>
                  <span className="font-semibold text-[#0f1923]">
                    {formatDate(certificate!.issuedAt)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#7f8c8d]">Статус</span>
                  <span className="font-semibold text-green-600">
                    ✓ Баталгаажсан
                  </span>
                </div>
              </div>
            )}

            <a
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#b8860b] text-white font-semibold text-sm hover:bg-[#d4a017] transition-all"
            >
              ISA вэбсайт руу буцах
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
