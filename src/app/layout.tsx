import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { ScrollAnimations } from "@/components/ScrollAnimations";

export const metadata: Metadata = {
  title: {
    default: "ISA — Олон Улсын Стандартын Академи",
    template: "%s | ISA",
  },
  description:
    "Олон улсад хүлээн зөвшөөрөгдсөн ISO стандартын сертификат сургалатаар мэргэжлийн ур чадвараа дээшлүүлэх",
  keywords: [
    "ISO 9001",
    "ISO 14001",
    "ISO 45001",
    "аудитор",
    "сургалт",
    "сертификат",
    "Монгол",
  ],
  openGraph: {
    title: "ISA — Олон Улсын Стандартын Академи",
    description: "Дэлхийн стандартыг Монголд нэвтрүүлэх мэргэжлийн сургалт",
    locale: "mn_MN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="mn">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={{
          fontFamily: "'DM Sans', system-ui, sans-serif",
          background: "#faf8f4",
          color: "#2c3e50",
        }}
      >
        <Providers>
          <ScrollAnimations />
          {children}
        </Providers>
      </body>
    </html>
  );
}
