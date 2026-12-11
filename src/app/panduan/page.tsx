import type { Metadata } from "next";
import { AppNav } from "@/components/AppNav";
import { PanduanClient } from "@/components/PanduanClient";

export const metadata: Metadata = {
  title: "Panduan mulai jualan — Niaga Analytics",
  description:
    "Baru mulai bisnis? Perbandingan jujur 10 marketplace Indonesia untuk pemula: besar pembeli, fee, kecocokan kategori, dan langkah setup toko dari nol.",
};

export default function PanduanPage() {
  return (
    <div className="min-h-screen bg-[var(--plane)] text-[var(--text-primary)]">
      <AppNav />
      <main className="overflow-x-hidden px-4 pb-16 pt-[84px] sm:px-6 md:ml-[76px] md:px-10 md:pb-16 md:pt-12">
        <PanduanClient />
      </main>
    </div>
  );
}
