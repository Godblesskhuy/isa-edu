import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export const metadata: Metadata = { title: "Admin" };

const adminNav = [
  { href: "/admin", label: "Overview", icon: "📊" },
  { href: "/admin/courses", label: "Сургалтууд", icon: "📚" },
  { href: "/admin/users", label: "Хэрэглэгчид", icon: "👥" },
  { href: "/admin/orders", label: "Захиалгууд", icon: "💳" },
  { href: "/admin/certificates", label: "Гэрчилгээнүүд", icon: "📜" },
  { href: "/admin/coupons", label: "Купонууд", icon: "🎟️" },
  { href: "/admin/requests", label: "Хүсэлтүүд", icon: "📋" },
  { href: "/admin/newsletter", label: "Newsletter", icon: "📧" },
  { href: "/admin/blog", label: "Блог", icon: "📝" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user?.id) redirect("/login");
  if ((session.user as any).role !== "ADMIN" && (session.user as any).role !== "INSTRUCTOR") {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen bg-[#faf8f4]">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-r border-[rgba(184,134,11,.12)] flex-shrink-0">
        <div className="p-5 border-b border-[rgba(184,134,11,.12)]">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#b8860b] to-[#d4a017] flex items-center justify-center text-white font-serif font-bold text-xs">
              ISA
            </div>
            <span className="font-bold text-sm text-[#0f1923]">Admin</span>
          </Link>
        </div>
        <nav className="p-3">
          {adminNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-[#2c3e50] hover:bg-[#faf8f4] hover:text-[#b8860b] transition-colors mb-0.5"
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
          <div className="mt-6 pt-4 border-t border-[rgba(184,134,11,.12)]">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-[#7f8c8d] hover:text-[#b8860b] transition-colors"
            >
              ← Dashboard
            </Link>
          </div>
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">{children}</div>
      </div>
    </div>
  );
}
