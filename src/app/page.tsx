import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AppNav } from "@/components/AppNav";
import { BarChart } from "@/components/MarketplaceCharts";
import { MARKETPLACES } from "@/data/marketplaces";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--plane)] text-[var(--text-primary)]">
      <AppNav />
      <main className="overflow-x-hidden px-4 pb-28 pt-8 sm:px-6 md:ml-[76px] md:px-10 md:pb-16 md:pt-12">
        <div className="mx-auto max-w-5xl">
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Pasar marketplace<br />Indonesia, <em className="text-[var(--accent)]">dalam angka.</em>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            Sepuluh marketplace, satu halaman per platform: skala, sektor terlaris, dan sumbernya. Plus kalkulator profit dan analisis toko dari link.
          </p>

          <section className="card mt-10 p-5">
            <h2 className="font-display text-lg font-bold">Pangsa GMV platform Indonesia 2025</h2>
            <p className="mb-4 mt-0.5 text-xs text-[var(--text-muted)]">Momentum Works 2026 · total platform US$57,7 miliar</p>
            <BarChart color="#c5e77e" points={[
              { label: "Shopee", value: 54, display: "54%" },
              { label: "TikTok Shop + Tokopedia", value: 38, display: "38%" },
              { label: "Lazada", value: 6, display: "6%" },
              { label: "Lainnya (turunan)", value: 2, display: "±2%" },
            ]} />
          </section>

          <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
            {MARKETPLACES.map((m) => (
              <Link key={m.slug} href={`/marketplace/${m.slug}`} className="group bg-[var(--surface-1)] px-5 py-5 transition-colors hover:bg-[var(--surface-2)]">
                <span className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)]" style={{ boxShadow: `inset 0 -3px 0 ${m.color}` }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://www.google.com/s2/favicons?domain=${m.domain}&sz=64`} alt="" width={24} height={24} loading="lazy" className="size-6 object-contain" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-lg font-bold text-white">{m.name}</span>
                    <span className="block truncate text-xs text-[var(--text-muted)]">{m.kind} · sejak {m.founded}</span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-white" />
                </span>
                <span className="mt-3 flex items-baseline justify-between gap-3">
                  <span className="truncate text-xs text-[var(--text-muted)]">{m.figures[0].label}</span>
                  <span className="shrink-0 font-display text-base font-bold tabular-nums" style={{ color: m.color }}>{m.figures[0].value}</span>
                </span>
                <span className="mt-1 block truncate text-xs text-[var(--text-secondary)]">Terlaris: {m.sectors[0].name}</span>
              </Link>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/kalkulator" className="inline-flex min-h-11 items-center rounded-full bg-[var(--accent)] px-5 text-sm font-bold text-[#0b0e0d] transition-transform active:scale-95">Kalkulator profit</Link>
            <Link href="/analytics" className="inline-flex min-h-11 items-center rounded-full border border-[var(--border-strong)] px-5 text-sm font-bold text-white transition-transform active:scale-95">Analisis toko dari link</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
