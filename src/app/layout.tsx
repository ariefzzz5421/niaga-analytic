import type { Metadata, Viewport } from "next";
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", weight: ["600", "700", "900"], style: ["normal", "italic"] });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Niaga Analytics — Marketplace Indonesia dalam angka",
  description:
    "Sepuluh marketplace Indonesia: pangsa GMV, sektor terlaris, dan sumbernya. Plus kalkulator profit dan analisis toko dari link Shopee, TikTok Shop, Tokopedia, Blibli.",
  keywords: ["marketplace indonesia", "shopee", "tokopedia", "tiktok shop", "lazada", "blibli", "estimasi omzet", "riset produk"],
  openGraph: {
    title: "Niaga Analytics",
    description: "Marketplace Indonesia dalam angka: skala, sektor terlaris, kalkulator profit, analisis toko.",
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = { themeColor: "#0b0e0d", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="page-backdrop">
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
