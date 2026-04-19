"use client";

import { useState } from "react";
import { Metadata } from "next";

const serviceTypes = [
  "ISO 9001 зөвлөх үйлчилгээ",
  "ISO 14001 зөвлөх үйлчилгээ",
  "ISO 45001 зөвлөх үйлчилгээ",
  "Чанарын менежмент",
  "Дотоод аудит",
  "Бусад",
];

export default function ContactPage() {
  const [orgForm, setOrgForm] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    courseInterest: "",
    participantCount: 1,
    message: "",
  });
  const [consultingForm, setConsultingForm] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    message: "",
  });
  const [loading, setLoading] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleOrgSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading("org");
    try {
      const res = await fetch("/api/organization-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orgForm),
      });
      if (res.ok) {
        setSuccess("org");
        setOrgForm({ companyName: "", contactPerson: "", email: "", phone: "", courseInterest: "", participantCount: 1, message: "" });
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(null);
  };

  const handleConsultingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading("consulting");
    try {
      const res = await fetch("/api/consulting-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(consultingForm),
      });
      if (res.ok) {
        setSuccess("consulting");
        setConsultingForm({ name: "", email: "", phone: "", serviceType: "", message: "" });
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-10 py-16">
      <div className="text-center mb-14">
        <h1 className="font-serif text-4xl font-bold text-[#0f1923] mb-4">
          Холбоо барих
        </h1>
        <p className="text-[#7f8c8d] max-w-lg mx-auto">
          Байгууллагын сургалт, зөвлөх үйлчилгээ, менторшип хөтөлбөрийн талаар мэдээлэл аваарай.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-10">
        {/* Organization pricing request */}
        <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[rgba(26,82,118,.08)] flex items-center justify-center text-xl">
              🏢
            </div>
            <div>
              <h2 className="font-bold text-[#0f1923]">Байгууллагын үнийн санал</h2>
              <p className="text-xs text-[#7f8c8d]">3+ хүн → автоматаар хямдрал</p>
            </div>
          </div>

          {success === "org" ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-green-100 mx-auto mb-4 flex items-center justify-center text-3xl text-green-600">
                ✓
              </div>
              <h3 className="font-bold text-[#0f1923] mb-2">Хүсэлт илгээгдлээ!</h3>
              <p className="text-sm text-[#7f8c8d]">Бид 24 цагийн дотор холбогдох болно.</p>
            </div>
          ) : (
            <form onSubmit={handleOrgSubmit} className="space-y-4">
              <input required type="text" placeholder="Компанийн нэр *" value={orgForm.companyName} onChange={(e) => setOrgForm({ ...orgForm, companyName: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b]" />
              <input required type="text" placeholder="Холбогдох хүний нэр *" value={orgForm.contactPerson} onChange={(e) => setOrgForm({ ...orgForm, contactPerson: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b]" />
              <div className="grid grid-cols-2 gap-3">
                <input required type="email" placeholder="Имейл *" value={orgForm.email} onChange={(e) => setOrgForm({ ...orgForm, email: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b]" />
                <input required type="tel" placeholder="Утас *" value={orgForm.phone} onChange={(e) => setOrgForm({ ...orgForm, phone: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b]" />
              </div>
              <input required type="text" placeholder="Сургалтын нэр / ISO стандарт" value={orgForm.courseInterest} onChange={(e) => setOrgForm({ ...orgForm, courseInterest: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b]" />
              <div>
                <label className="block text-xs text-[#7f8c8d] mb-1">Оролцогчийн тоо</label>
                <input type="number" min={1} value={orgForm.participantCount} onChange={(e) => setOrgForm({ ...orgForm, participantCount: Number(e.target.value) })} className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b]" />
              </div>
              <textarea placeholder="Нэмэлт мэдээлэл" rows={3} value={orgForm.message} onChange={(e) => setOrgForm({ ...orgForm, message: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b] resize-none" />
              <button type="submit" disabled={loading === "org"} className="w-full py-3 rounded-lg bg-[#b8860b] text-white font-bold text-sm hover:bg-[#d4a017] transition-all disabled:opacity-50">
                {loading === "org" ? "Илгээж байна..." : "Илгээх →"}
              </button>
            </form>
          )}
        </div>

        {/* Consulting request */}
        <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[rgba(39,174,96,.08)] flex items-center justify-center text-xl">
              🎯
            </div>
            <div>
              <h2 className="font-bold text-[#0f1923]">Зөвлөх үйлчилгээ</h2>
              <p className="text-xs text-[#7f8c8d]">Менежментийн систем зөвлөх</p>
            </div>
          </div>

          {success === "consulting" ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-green-100 mx-auto mb-4 flex items-center justify-center text-3xl text-green-600">
                ✓
              </div>
              <h3 className="font-bold text-[#0f1923] mb-2">Хүсэлт илгээгдлээ!</h3>
              <p className="text-sm text-[#7f8c8d]">Бид 24 цагийн дотор холбогдох болно.</p>
            </div>
          ) : (
            <form onSubmit={handleConsultingSubmit} className="space-y-4">
              <input required type="text" placeholder="Нэр *" value={consultingForm.name} onChange={(e) => setConsultingForm({ ...consultingForm, name: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b]" />
              <div className="grid grid-cols-2 gap-3">
                <input required type="email" placeholder="Имейл *" value={consultingForm.email} onChange={(e) => setConsultingForm({ ...consultingForm, email: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b]" />
                <input type="tel" placeholder="Утас" value={consultingForm.phone} onChange={(e) => setConsultingForm({ ...consultingForm, phone: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b]" />
              </div>
              <select required value={consultingForm.serviceType} onChange={(e) => setConsultingForm({ ...consultingForm, serviceType: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b]">
                <option value="">Үйлчилгээний төрөл сонгох</option>
                {serviceTypes.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <textarea placeholder="Тайлбар / шаардлага" rows={4} value={consultingForm.message} onChange={(e) => setConsultingForm({ ...consultingForm, message: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b] resize-none" />
              <button type="submit" disabled={loading === "consulting"} className="w-full py-3 rounded-lg bg-[#0f1923] text-white font-bold text-sm hover:bg-[#142332] transition-all disabled:opacity-50">
                {loading === "consulting" ? "Илгээж байна..." : "Илгээх →"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Contact info */}
      <div className="mt-12 grid grid-cols-3 gap-6 text-center">
        <div className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-6">
          <div className="text-2xl mb-2">📍</div>
          <div className="font-semibold text-[#0f1923] text-sm">Хаяг</div>
          <div className="text-xs text-[#7f8c8d] mt-1">Сүхбаатар дүүрэг, Метро бизнес төв, 10 давхар</div>
        </div>
        <div className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-6">
          <div className="text-2xl mb-2">📞</div>
          <div className="font-semibold text-[#0f1923] text-sm">Утас</div>
          <div className="text-xs text-[#7f8c8d] mt-1">7711-9218</div>
        </div>
        <div className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-6">
          <div className="text-2xl mb-2">📧</div>
          <div className="font-semibold text-[#0f1923] text-sm">Имейл</div>
          <div className="text-xs text-[#7f8c8d] mt-1">info@isa.edu.mn</div>
        </div>
      </div>
    </div>
  );
}
