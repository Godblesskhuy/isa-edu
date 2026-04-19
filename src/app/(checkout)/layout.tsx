import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { TopBar } from "@/components/marketing/TopBar";
import { Navbar } from "@/components/marketing/Navbar";

export default async function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) {
    redirect("/login?callbackUrl=/checkout");
  }

  return (
    <>
      <TopBar />
      <Navbar />
      <main className="min-h-screen bg-[#faf8f4] py-10">{children}</main>
    </>
  );
}
