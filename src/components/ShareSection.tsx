"use client";

import { Calendar, Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getMarketplace } from "@/data/marketplaces";
import { MarketplaceLogo } from "./MarketplaceLogo";

type Slice = { label: string; slugs: string[]; value: number; display: string; color: string };
type YearData = { year: number; total: string; slices: Slice[] };

/** Only years with a published Indonesia share breakdown on one basis
    (Momentum Works platform GMV). Earlier years are not offered: no
    verified same-basis breakdown was found. "Lainnya" is derived. */
const YEARS: YearData[] = [
  {
    year: 2025, total: "US$57,7 miliar",
    slices: [
      { label: "Shopee", slugs: ["shopee"], value: 54, display: "54%", color: "#ee4d2d" },
      { label: "TikTok Shop + Tokopedia", slugs: ["tiktok-shop", "tokopedia"], value: 38, display: "38%", color: "#fe2c55" },
      { label: "Lazada", slugs: ["lazada"], value: 6, display: "6%", color: "#4854d8" },
      { label: "Lainnya (turunan)", slugs: [], value: 2, display: "±2%", color: "#5b6660" },
    ],
  },
  {
    year: 2024, total: "US$56,5 miliar",
    slices: [
      { label: "Shopee", slugs: ["shopee"], value: 46, display: "46%", color: "#ee4d2d" },
      { label: "Tokopedia", slugs: ["tokopedia"], value: 23, display: "23%", color: "#42b549" },
      { label: "TikTok Shop", slugs: ["tiktok-shop"], value: 11, display: "11%", color: "#fe2c55" },
      { label: "Lazada", slugs: ["lazada"], value: 7, display: "±7%", color: "#4854d8" },
      { label: "Lainnya (turunan)", slugs: [], value: 13, display: "±13%", color: "#5b6660" },
    ],
  },
];

function SliceLogos({ slugs }: { slugs: string[] }) {
  if (slugs.length === 0) {
    return <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface-2)] text-xs font-bold text-[var(--text-muted)]">…</span>;
  }
  return (
    <span className="flex shrink-0 -space-x-2">
      {slugs.map((slug) => {
        const m = getMarketplace(slug);
        return m ? <MarketplaceLogo key={slug} m={m} size={32} imgSize={18} /> : null;
      })}
    </span>
  );
}

export function ShareSection() {
  const [data, setData] = useState(YEARS[0]);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  let acc = 0;
  const stops = data.slices.map((s) => {
    const from = acc;
    acc += s.value;
    return `${s.color} ${from}% ${acc}%`;
  }).join(", ");
  const slice = data.slices[active] ?? data.slices[0];
  const max = Math.max(...data.slices.map((s) => s.value));

  return (
    <section className="card mt-10 p-5">
      <div className="flex flex-wrap items-start gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-lg font-bold">Pangsa GMV platform Indonesia {data.year}</h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Momentum Works · total platform {data.total}. Tahun sebelum 2024 tidak ditawarkan: rincian pangsa Indonesia satu basis tidak terpublikasi.
          </p>
        </div>
        <div ref={ref} className="relative shrink-0">
          <button type="button" onClick={() => setOpen((o) => !o)} aria-haspopup="listbox" aria-expanded={open}
            aria-label={`Tahun ${data.year}. Ganti tahun`}
            className="flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-1)] px-3 transition-transform hover:border-[var(--border-strong)] active:scale-95">
            <Calendar className="size-4 text-[var(--text-muted)]" />
            <span className="text-sm font-bold tabular-nums text-white">{data.year}</span>
            <ChevronDown className={`size-4 text-[var(--text-muted)] transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
          {open ? (
            <ul role="listbox" aria-label="Pilih tahun" className="absolute right-0 z-50 mt-2 w-36 rounded-2xl border border-[var(--border)] bg-[var(--surface-1)] p-1.5 shadow-2xl">
              {YEARS.map((y) => (
                <li key={y.year}>
                  <button type="button" role="option" aria-selected={y.year === data.year}
                    onClick={() => { setData(y); setActive(0); setOpen(false); }}
                    className={`flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-sm font-bold tabular-nums transition-colors ${y.year === data.year ? "bg-[var(--accent-soft)] text-white" : "text-[var(--text-secondary)] hover:bg-[var(--surface-2)]"}`}>
                    {y.year}
                    {y.year === data.year ? <Check className="size-4 text-[var(--accent)]" /> : null}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row sm:gap-8">
        <div className="relative shrink-0" role="img"
          aria-label={`Pie pangsa ${data.year}: ${data.slices.map((s) => `${s.label} ${s.display}`).join(", ")}`}>
          <div className="size-44 rounded-full transition-all duration-500 sm:size-52"
            style={{ background: `conic-gradient(${stops})` }} />
          <div className="absolute inset-0 m-auto grid size-24 place-items-center rounded-full bg-[var(--surface-1)] text-center sm:size-28">
            <div>
              <p className="font-display text-xl font-bold tabular-nums text-white">{slice.display}</p>
              <p className="mx-auto max-w-[84px] truncate text-[11px] font-semibold text-[var(--text-secondary)]">{slice.label}</p>
            </div>
          </div>
        </div>

        <ul className="w-full min-w-0 flex-1 space-y-1">
          {data.slices.map((s, i) => (
            <li key={s.label}>
              <button type="button" onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}
                aria-pressed={i === active}
                className={`flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left transition-colors ${i === active ? "bg-[var(--surface-2)]" : ""}`}>
                <SliceLogos slugs={s.slugs} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className={`truncate text-sm ${i === active ? "font-bold text-white" : "text-[var(--text-secondary)]"}`}>{s.label}</span>
                    <span className="shrink-0 text-sm font-bold tabular-nums text-white">{s.display}</span>
                  </span>
                  <span className="mt-1 block h-2 overflow-hidden rounded-full bg-[var(--surface-3)]">
                    <span className="block h-full rounded-full transition-all duration-500"
                      style={{ width: `${(s.value / max) * 100}%`, background: i === active ? s.color : `color-mix(in oklab, ${s.color} 55%, transparent)` }} />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
