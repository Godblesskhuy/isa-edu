import { Navbar } from "@/components/marketing/Navbar";
import { TopBar } from "@/components/marketing/TopBar";
import { Footer, CTASection } from "@/components/marketing/Footer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>{children}</main>
      <CTASection />
      <Footer />
    </>
  );
}
