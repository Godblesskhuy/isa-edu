import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Admin Dashboard" };

export default async function AdminDashboardPage() {
  const [
    userCount,
    courseCount,
    orderCount,
    pendingOrders,
    certificateCount,
    subscriberCount,
    recentOrders,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.course.count({ where: { active: true } }),
    prisma.order.count(),
    prisma.order.count({ where: { status: "PENDING" } }),
    prisma.certificate.count(),
    prisma.subscriber.count({ where: { subscribed: true } }),
    prisma.order.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      include: { user: { select: { name: true, email: true } } },
    }),
  ]);

  const stats = [
    { label: "Нийт хэрэглэгч", value: userCount, icon: "👥", color: "#1a5276" },
    { label: "Сургалтууд", value: courseCount, icon: "📚", color: "#b8860b" },
    { label: "Захиалгууд", value: orderCount, icon: "💳", color: "#27ae60" },
    { label: "Хүлээгдэж буй", value: pendingOrders, icon: "⏳", color: "#e67e22" },
    { label: "Гэрчилгээнүүд", value: certificateCount, icon: "📜", color: "#8e44ad" },
    { label: "Subscribers", value: subscriberCount, icon: "📧", color: "#2980b9" },
  ];

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-[#0f1923] mb-8">
        Admin Dashboard
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-5 mb-10">
        {stats.map((s, i) => (
          <div
            key={i}
            className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-6 flex items-center gap-4"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ backgroundColor: `${s.color}15` }}
            >
              {s.icon}
            </div>
            <div>
              <div className="font-serif text-2xl font-bold text-[#0f1923]">
                {s.value.toLocaleString()}
              </div>
              <div className="text-sm text-[#7f8c8d]">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-4 gap-4 mb-10">
        {[
          { label: "+ Шинэ курс", href: "/admin/courses", color: "#b8860b" },
          { label: "+ Купон үүсгэх", href: "/admin/coupons", color: "#27ae60" },
          { label: "Захиалгууд", href: "/admin/orders", color: "#1a5276" },
          { label: "Newsletter", href: "/admin/newsletter", color: "#2980b9" },
        ].map((link, i) => (
          <Link
            key={i}
            href={link.href}
            className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-4 text-center text-sm font-semibold hover:shadow-md transition-all"
            style={{ color: link.color }}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-white rounded-xl border border-[rgba(184,134,11,.12)] overflow-hidden">
        <div className="px-6 py-4 border-b border-[rgba(184,134,11,.12)]">
          <h2 className="font-bold text-[#0f1923]">Сүүлийн захиалгууд</h2>
        </div>
        <table className="w-full">
          <thead>
            <tr className="text-xs text-[#7f8c8d] border-b border-[rgba(184,134,11,.08)]">
              <th className="text-left px-6 py-3 font-medium">Захиалга</th>
              <th className="text-left px-6 py-3 font-medium">Хэрэглэгч</th>
              <th className="text-left px-6 py-3 font-medium">Дүн</th>
              <th className="text-left px-6 py-3 font-medium">Статус</th>
              <th className="text-left px-6 py-3 font-medium">Огноо</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr key={order.id} className="border-b border-[rgba(184,134,11,.04)] hover:bg-[#faf8f4]">
                <td className="px-6 py-3.5 font-mono text-xs">{order.orderNo}</td>
                <td className="px-6 py-3.5 text-sm">
                  <div className="font-semibold">{order.user.name}</div>
                  <div className="text-xs text-[#7f8c8d]">{order.user.email}</div>
                </td>
                <td className="px-6 py-3.5 font-semibold text-[#b8860b]">
                  {order.totalAmount.toLocaleString()}₮
                </td>
                <td className="px-6 py-3.5">
                  <span
                    className={`inline-block text-xs px-2.5 py-1 rounded-full font-semibold ${
                      order.status === "PAID"
                        ? "bg-green-100 text-green-700"
                        : order.status === "PENDING"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {order.status === "PAID"
                      ? "✓ Төлөгдсөн"
                      : order.status === "PENDING"
                      ? "⏳ Хүлээгдэж буй"
                      : "✗ Цуцлагдсан"}
                  </span>
                </td>
                <td className="px-6 py-3.5 text-xs text-[#7f8c8d]">
                  {order.createdAt.toLocaleDateString("mn-MN")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
