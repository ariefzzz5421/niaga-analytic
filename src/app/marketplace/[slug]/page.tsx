import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppNav } from "@/components/AppNav";
import { BarChart, SectorBars } from "@/components/MarketplaceCharts";
import { MARKETPLACES, getMarketplace } from "@/data/marketplaces";

export function generateStaticParams() {
  return MARKETPLACES.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = getMarketplace((await params).slug);
  return m
    ? { title: `${m.name} — Niaga Analytics`, description: m.summary }
    : { title: "Marketplace — Niaga Analytics" };
}

export default async function MarketplacePage({ params }: { params: Promise<{ slug: string }> }) {
  const m = getMarketplace((await params).slug);
  if (!m) notFound();
  const others = MARKETPLACES.filter((x) => x.slug !== m.slug);

  return (
    <div className="min-h-screen bg-[var(--plane)] text-[var(--text-primary)]">
      <AppNav />
      <main className="overflow-x-hidden px-4 pb-28 pt-8 sm:px-6 md:ml-[76px] md:px-10 md:pb-16 md:pt-12">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-start gap-4">
            <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]" style={{ boxShadow: `inset 0 -4px 0 ${m.color}` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://www.google.com/s2/favicons?domain=${m.domain}&sz=128`} alt="" width={40} height={40} className="size-10 object-contain" />
            </span>
            <div className="min-w-0">
              <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{m.name}</h1>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {m.kind} · berdiri <strong style={{ color: m.color }}>{m.founded}</strong> · {m.hq}
              </p>
              <p className="text-sm text-[var(--text-secondary)]">Pemilik: {m.owner}</p>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">{m.summary}</p>

          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] lg:grid-cols-4">
            {m.figures.map((figure) => (
              <div key={figure.label} className="bg-[var(--surface-1)] px-4 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">{figure.label}</p>
                <p className="mt-1.5 font-display text-2xl font-bold tabular-nums text-white">{figure.value}</p>
                <p className="mt-1 text-[11px] text-[var(--text-muted)]">{figure.source}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <section className="card p-5">
              <h2 className="font-display text-lg font-bold">{m.chartTitle}</h2>
              <p className="mb-4 mt-0.5 text-xs text-[var(--text-muted)]">{m.chartBasis}</p>
              <BarChart points={m.chart} color={m.color} />
            </section>
            <section className="card p-5">
              <h2 className="font-display text-lg font-bold">{m.sectorTitle}</h2>
              <p className="mb-4 mt-0.5 text-xs text-[var(--text-muted)]">{m.sectorBasis}</p>
              <SectorBars sectors={m.sectors} color={m.color} />
            </section>
          </div>

          <p className="mt-6 text-xs text-[var(--text-muted)]">
            Sumber: {m.sources.map((s, i) => (
              <span key={s.url}>{i > 0 ? " · " : ""}<a href={s.url} target="_blank" rel="noreferrer noopener" className="font-semibold text-[var(--text-secondary)] underline-offset-2 hover:underline">{s.label}</a></span>
            ))}. Angka turunan ditandai; yang tidak terverifikasi tidak ditampilkan.
          </p>

          <nav className="mt-10 flex flex-wrap gap-2" aria-label="Marketplace lain">
            {others.map((other) => (
              <Link key={other.slug} href={`/marketplace/${other.slug}`} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--border)] px-4 text-sm font-semibold text-[var(--text-secondary)] transition-transform hover:border-[var(--border-strong)] hover:text-white active:scale-95">
                <span className="size-2 rounded-full" style={{ background: other.color }} />{other.name}
              </Link>
            ))}
          </nav>
        </div>
      </main>
    </div>
  );
}
