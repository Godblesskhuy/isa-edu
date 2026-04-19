import type { Metadata } from "next";
import { Navbar } from "@/components/marketing/Navbar";
import { TopBar } from "@/components/marketing/TopBar";
import { Footer } from "@/components/marketing/Footer";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Миний Dashboard",
};

export default async function LmsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) {
    redirect("/login");
  }

  return (
    <>
      <TopBar />
      <Navbar />
      <main className="min-h-screen bg-[#faf8f4]">{children}</main>
    </>
  );
}
