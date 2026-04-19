"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { formatPrice, courseLevelLabel } from "@/lib/utils";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const courseId = searchParams.get("courseId");

  const [cart, setCart] = useState<any[]>([]);
  const [couponCode, setCouponCode] = useState("");
  const [couponResult, setCouponResult] = useState<any>(null);
  const [couponLoading, setCouponLoading] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [qpayData, setQpayData] = useState<any>(null);
  const [orderStatus, setOrderStatus] = useState<"idle" | "pending" | "paid">("idle");

  // Fetch course details
  useEffect(() => {
    if (!courseId) return;

    // In production, fetch from API
    // For now, use sample data
    setCart([
      {
        courseId,
        title: "Чанарын менежментийн тогтолцооны дотоод аудиторын сургалт",
        isoStandard: "ISO 9001:2015",
        level: "INTERNAL_AUDITOR",
        price: 450000,
      },
    ]);
  }, [courseId]);

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const discount = couponResult?.valid ? couponResult.discountAmount : 0;
  const total = subtotal - discount;

  const handleCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: couponCode,
          courseId,
          totalAmount: subtotal,
          participantCount: 1,
        }),
      });
      const data = await res.json();
      setCouponResult(data);
    } catch (err) {
      console.error(err);
    }
    setCouponLoading(false);
  };

  const handleQpayPayment = async () => {
    if (total === 0) {
      // Free course - direct enroll
      await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId }),
      });
      router.push(`/courses/${cart[0]?.courseId}`);
      return;
    }

    setPaymentLoading(true);
    try {
      const res = await fetch("/api/qpay/invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          couponCode: couponResult?.valid ? couponCode : undefined,
          discountAmount: discount,
          totalAmount: total,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Төлбөр үүсгэж чадсангүй.");
        setPaymentLoading(false);
        return;
      }

      setQpayData(data.data);

      // Poll for payment status
      pollPaymentStatus(data.data.orderNo);
    } catch (err) {
      console.error(err);
      alert("Системийн алдаа гарлаа.");
    }
    setPaymentLoading(false);
  };

  const pollPaymentStatus = async (orderNo: string) => {
    const interval = setInterval(async () => {
      const res = await fetch(`/api/orders/${orderNo}`);
      const data = await res.json();
      if (data.status === "PAID") {
        clearInterval(interval);
        setOrderStatus("paid");
        setTimeout(() => {
          router.push("/dashboard");
        }, 2000);
      }
    }, 5000);
  };

  // Qpay QR shown
  if (qpayData) {
    return (
      <div className="max-w-lg mx-auto px-6">
        <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] shadow-[0_2px_40px_rgba(15,25,35,.06)] overflow-hidden">
          {orderStatus === "paid" ? (
            <div className="p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-green-100 mx-auto mb-6 flex items-center justify-center text-4xl text-green-600">
                ✓
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#0f1923] mb-2">
                Төлбөр амжилттай!
              </h2>
              <p className="text-[#7f8c8d]">
                Та сургалтаар амжилттай бүртгэгдлээ. Dashboard руу шилжиж байна...
              </p>
            </div>
          ) : (
            <>
              <div className="bg-[#0f1923] text-white p-6 text-center">
                <h2 className="font-bold text-lg mb-1">Төлбөр төлөх</h2>
                <div className="font-mono text-[#b8860b] text-xl font-bold">
                  {formatPrice(total)}
                </div>
              </div>
              <div className="p-8 text-center">
                <p className="text-sm text-[#7f8c8d] mb-6">
                  Доорх QR кодыг Qpay апп-аар уншиж төлбөрөө төлнө үү.
                </p>
                {qpayData.qrImage && (
                  <div className="bg-white p-4 rounded-xl border border-[rgba(184,134,11,.12)] inline-block mb-6">
                    <Image
                      src={`data:image/png;base64,${qpayData.qrImage}`}
                      alt="Qpay QR"
                      width={200}
                      height={200}
                      className="mx-auto"
                      unoptimized
                    />
                  </div>
                )}
                <div className="text-xs text-[#7f8c8d] mb-4">
                  Захиалгын дугаар: <span className="font-mono">{qpayData.orderNo}</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-[#7f8c8d]">
                  <div className="w-2 h-2 rounded-full bg-[#b8860b] animate-pulse" />
                  Төлбөр хүлээж байна...
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-6 text-center py-16">
        <p className="text-[#7f8c8d]">Сагс хоосон байна.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6">
      <h1 className="font-serif text-3xl font-bold text-[#0f1923] mb-8">
        Сагс ба Төлбөр
      </h1>

      <div className="grid gap-6">
        {/* Cart items */}
        <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-6">
          <h2 className="font-bold text-[#0f1923] mb-4">Сагс</h2>
          {cart.map((item) => (
            <div key={item.courseId} className="flex justify-between items-start py-4 border-b border-black/[0.04] last:border-0">
              <div>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-[rgba(26,82,118,.08)] text-[#1a5276]">
                  {item.isoStandard}
                </span>
                <h3 className="font-bold text-[#0f1923] mt-2 mb-1">{item.title}</h3>
                <p className="text-xs text-[#7f8c8d]">{courseLevelLabel(item.level)}</p>
              </div>
              <div className="font-serif text-lg font-bold text-[#b8860b] ml-4">
                {formatPrice(item.price)}
              </div>
            </div>
          ))}
        </div>

        {/* Coupon */}
        <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-6">
          <h2 className="font-bold text-[#0f1923] mb-4">Купон хямдрал</h2>
          <div className="flex gap-3">
            <input
              type="text"
              value={couponCode}
              onChange={(e) => {
                setCouponCode(e.target.value);
                setCouponResult(null);
              }}
              placeholder="Купон код (жишээ: ISA10, GROUP3)"
              className="flex-1 px-4 py-3 rounded-lg border border-[rgba(184,134,11,.12)] bg-[#faf8f4] text-sm focus:outline-none focus:border-[#b8860b]"
            />
            <button
              onClick={handleCoupon}
              disabled={!couponCode || couponLoading}
              className="px-6 py-3 rounded-lg bg-[#0f1923] text-white text-sm font-semibold hover:bg-[#142332] transition-all disabled:opacity-50"
            >
              {couponLoading ? "Шалгаж байна..." : "Хэрэглэх"}
            </button>
          </div>
          {couponResult && (
            <div className={`mt-3 text-sm px-4 py-3 rounded-lg ${couponResult.valid ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
              {couponResult.message}
            </div>
          )}
          <p className="text-xs text-[#7f8c8d] mt-2">
            💡 3+ хүн суралцахаар хямдрал автоматаар хэрэглэгдэнэ
          </p>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-6">
          <h2 className="font-bold text-[#0f1923] mb-4">Дүн</h2>
          <div className="space-y-3 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-[#7f8c8d]">Дүн</span>
              <span className="font-semibold">{formatPrice(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Хямдрал</span>
                <span className="font-semibold">-{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-bold pt-3 border-t border-black/[0.04]">
              <span>Нийт</span>
              <span className="font-serif text-xl text-[#b8860b]">{formatPrice(total)}</span>
            </div>
          </div>

          <button
            onClick={handleQpayPayment}
            disabled={paymentLoading}
            className="w-full py-4 rounded-xl bg-[#b8860b] text-white font-bold text-base hover:bg-[#d4a017] transition-all disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {paymentLoading ? (
              "Төлбөр үүсгэж байна..."
            ) : (
              <>
                <span>Qpay QR</span> → <span>Төлбөр төлөх</span>
              </>
            )}
          </button>

          <p className="text-xs text-[#7f8c8d] text-center mt-3">
            🔒 Аюулгүй төлбөр • Qpay Mongolia
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="max-w-2xl mx-auto px-6 py-16 text-center text-[#7f8c8d]">Ачаалж байна...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
