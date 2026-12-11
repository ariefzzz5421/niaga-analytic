"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarRange, Check, ChevronDown } from "lucide-react";
import { MONTHLY_VISITS, USER_STATS, type Marketplace } from "@/data/marketplaces";
import { BarChart, HistoryChart } from "./MarketplaceCharts";

type Timeframe = "bulanan" | "tahunan" | "alltime";
const OPTIONS: { id: Timeframe; label: string }[] = [
  { id: "bulanan", label: "Bulanan" },
  { id: "tahunan", label: "Tahunan" },
  { id: "alltime", label: "All time" },
];

/**
 * Timeframe filter (compact Dropdown Box, v22): Bulanan = monthly web-visit
 * series where published, Tahunan = founding→2026 history, All time =
 * cumulative figures. Missing timeframe data is stated, never fabricated.
 */
export function TimeframeSection({ m }: { m: Marketplace }) {
  const [tf, setTf] = useState<Timeframe>("tahunan");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const monthly = MONTHLY_VISITS[m.slug];
  const first = m.history[0];
  const last = m.history[m.history.length - 1];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const title = tf === "bulanan" ? "Kunjungan web per bulan" : tf === "tahunan" ? m.historyTitle : `${m.name} sepanjang masa`;
  const basis =
    tf === "bulanan"
      ? monthly?.basis ?? "Seri bulanan tidak dipublikasikan untuk platform ini"
      : tf === "tahunan"
        ? `${m.founded}–2026 · ${m.historyBasis}`
        : `Kumulatif sejak berdiri ${m.founded} · unduhan Google Play (AppBrain, Nov 2026), bukan pengguna aktif`;

  return (
    <section className="card mt-6 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-display text-lg font-bold">{title}</h2>
          <p className="mb-2 mt-0.5 text-xs text-[var(--text-muted)]">{basis}</p>
        </div>
        <div ref={ref} className="relative shrink-0">
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="listbox"
            className="flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 text-sm font-semibold text-white transition-transform active:scale-95">
            <CalendarRange className="size-4 text-[var(--accent)]" />
            {OPTIONS.find((o) => o.id === tf)?.label}
            <ChevronDown className={`size-4 text-[var(--text-muted)] transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
          {open ? (
            <div role="listbox" aria-label="Rentang waktu"
              className="animate-fade-up absolute right-0 z-40 mt-2 w-44 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-3)] p-1.5 shadow-2xl">
              {OPTIONS.map((o) => (
                <button key={o.id} type="button" role="option" aria-selected={tf === o.id}
                  onClick={() => { setTf(o.id); setOpen(false); }}
                  className={`flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-sm font-semibold transition-transform active:scale-[0.98] ${tf === o.id ? "bg-[var(--accent-soft)] text-white" : "text-[var(--text-secondary)] hover:bg-[var(--surface-2)] hover:text-white"}`}>
                  {o.label}
                  {tf === o.id ? <Check className="size-4 text-[var(--accent)]" /> : null}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div key={tf} className="animate-fade-up">
        {tf === "bulanan" ? (
          monthly ? (
            <BarChart points={monthly.points} color={m.color} />
          ) : (
            <p className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-2)] p-5 text-sm leading-relaxed text-[var(--text-secondary)]">
              Data bulanan {m.name} tidak dipublikasikan dari sumber yang bisa diverifikasi, jadi tidak ditampilkan.
              Lihat <strong className="text-white">Tahunan</strong> untuk deret sejak berdiri, atau <strong className="text-white">All time</strong> untuk angka kumulatif.
            </p>
          )
        ) : tf === "tahunan" ? (
          <HistoryChart founded={m.founded} points={m.history} color={m.color} />
        ) : (
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-3">
            <div className="bg-[var(--surface-2)] px-4 py-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">{USER_STATS[m.slug]?.[0]?.label ?? "Unduhan Google Play"}</p>
              <p className="mt-1.5 font-display text-2xl font-bold tabular-nums text-white">{USER_STATS[m.slug]?.[0]?.value ?? "—"}</p>
              <p className="mt-1 text-[11px] text-[var(--text-muted)]">{USER_STATS[m.slug]?.[0]?.source}</p>
            </div>
            <div className="bg-[var(--surface-2)] px-4 py-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">Beroperasi sejak</p>
              <p className="mt-1.5 font-display text-2xl font-bold tabular-nums text-white">{m.founded}</p>
              <p className="mt-1 text-[11px] text-[var(--text-muted)]">{2026 - m.founded} tahun sampai 2026 · {m.hq}</p>
            </div>
            <div className="bg-[var(--surface-2)] px-4 py-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">Titik data pertama → terakhir</p>
              <p className="mt-1.5 font-display text-lg font-bold tabular-nums text-white">
                {first ? `${Math.floor(first.year)}: ${first.display}` : "—"}
                {last && last !== first ? ` → ${Math.floor(last.year)}: ${last.display}` : ""}
              </p>
              <p className="mt-1 text-[11px] text-[var(--text-muted)]">{m.historyBasis}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
