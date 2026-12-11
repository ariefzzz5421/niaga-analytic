import type { Metadata } from "next";
import { AppNav } from "@/components/AppNav";
import { ProfitabilityCalculator } from "@/components/ProfitabilityCalculator";

export const metadata: Metadata = {
  title: "Kalkulator Profit — Niaga Analytics",
  description: "Hitung harga jual minimum dari HPP dengan fee marketplace yang sudah dipreset.",
};

export default function KalkulatorPage() {
  return (
    <div className="min-h-screen bg-[var(--plane)] text-[var(--text-primary)]">
      <AppNav />
      <main className="overflow-x-hidden px-4 pb-16 pt-8 sm:px-6 ml-[60px] md:ml-[76px] md:px-10 md:pb-16 md:pt-12">
        <div className="mx-auto max-w-5xl">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Kalkulator profit</h1>
          <p className="mb-6 mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">Harga jual minimum dari HPP, fee marketplace sudah dipreset.</p>
          <ProfitabilityCalculator />
        </div>
      </main>
    </div>
  );
}
