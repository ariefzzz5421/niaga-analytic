"use client";

import {
  Armchair, Baby, Car, CookingPot, Cpu, Dumbbell, Gamepad2, Gem, HeartPulse,
  Home, Laptop, Plane, Shirt, ShoppingBasket, Smartphone, Sofa, Sparkles,
  SprayCan, Store, UtensilsCrossed, Wrench, type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import type { ChartPoint, Sector } from "@/data/marketplaces";

/** Interactive bar chart: hover/tap a bar to pin its readout. */
export function BarChart({ points, color }: { points: ChartPoint[]; color: string }) {
  const [active, setActive] = useState(points.length - 1);
  const max = Math.max(...points.map((p) => p.value));
  const point = points[active];
  return (
    <div>
      <div className="mb-3 flex items-baseline gap-3">
        <span className="font-display text-2xl font-bold tabular-nums text-white">{point.display}</span>
        <span className="text-sm text-[var(--text-secondary)]">{point.label}</span>
      </div>
      <div className="flex h-44 items-end gap-2" role="img" aria-label={`Chart: ${points.map((p) => `${p.label} ${p.display}`).join(", ")}`}>
        {points.map((p, i) => (
          <button key={p.label} type="button" onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}
            aria-label={`${p.label}: ${p.display}`} aria-pressed={i === active}
            className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
            <span className={`text-[11px] font-bold tabular-nums transition-opacity ${i === active ? "opacity-100 text-white" : "opacity-0 group-hover:opacity-70"}`}>{p.display}</span>
            <span className="w-full rounded-t-md transition-all duration-500" style={{ height: `${Math.max(4, (p.value / max) * 72)}%`, background: i === active ? color : `color-mix(in oklab, ${color} 45%, transparent)` }} />
            <span className={`w-full truncate text-center text-[11px] ${i === active ? "font-bold text-white" : "text-[var(--text-muted)]"}`}>{p.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** Relevant lucide icon per sector name (keyword match, ID + EN). */
function sectorIcon(name: string): LucideIcon {
  const n = name.toLowerCase();
  if (/kecantikan|perawatan|beauty|fragrance|makeup|skincare|hair|body care/.test(n)) return Sparkles;
  if (/fashion|apparel|sport/.test(n)) return n.includes("sport") ? Dumbbell : Shirt;
  if (/sepatu|shoes/.test(n)) return Shirt;
  if (/aksesori/.test(n)) return Gem;
  if (/makanan|minuman|kuliner|horeca|resto|fmcg|grocery/.test(n)) return n.includes("retail") ? ShoppingBasket : UtensilsCrossed;
  if (/retail/.test(n)) return Store;
  if (/dapur/.test(n)) return CookingPot;
  if (/rumah|living|furnitur/.test(n)) return n.includes("furnitur") ? Armchair : Sofa;
  if (/kebutuhan rumah|household|hobi/.test(n)) return Home;
  if (/elektronik|smartphone|gadget/.test(n)) return Smartphone;
  if (/komputer|it &|3c|pc,|laptop/.test(n)) return Laptop;
  if (/kantor|printer/.test(n)) return Cpu;
  if (/mro|servis|solusi/.test(n)) return Wrench;
  if (/kesehatan/.test(n)) return HeartPulse;
  if (/otomotif|auto/.test(n)) return Car;
  if (/gaming/.test(n)) return Gamepad2;
  if (/mitra|warung/.test(n)) return Store;
  if (/investasi/.test(n)) return Gem;
  if (/travel/.test(n)) return Plane;
  if (/bayi|baby/.test(n)) return Baby;
  if (/kebersihan|cleaning/.test(n)) return SprayCan;
  return ShoppingBasket;
}

/** Best-selling sector ranking. Values only where a source publishes them. */
export function SectorBars({ sectors, color }: { sectors: Sector[]; color: string }) {
  const max = Math.max(...sectors.map((s) => s.value ?? 0), 1);
  return (
    <ol className="flex flex-col gap-3">
      {sectors.map((sector, i) => (
        <li key={sector.name} className="flex items-center gap-3">
          <span className="w-6 shrink-0 text-right font-display text-sm font-bold tabular-nums" style={{ color: i === 0 ? color : "var(--text-muted)" }}>{i + 1}</span>
          <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface-2)]" style={{ color: i === 0 ? color : "var(--text-secondary)" }}>
            {(() => { const Icon = sectorIcon(sector.name); return <Icon className="size-4" />; })()}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-3">
              <span className={`truncate text-sm ${i === 0 ? "font-bold text-white" : "text-[var(--text-secondary)]"}`}>{sector.name}</span>
              <span className={`shrink-0 text-sm font-bold tabular-nums ${sector.display ? "text-white" : "text-[var(--text-muted)]"}`} title={sector.display ? undefined : "Persentase tidak dipublikasikan"}>{sector.display ?? "—"}</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--surface-3)]">
              <div className="h-full rounded-full transition-all duration-700" style={{
                width: sector.value != null ? `${Math.max(3, (sector.value / max) * 100)}%` : `${100 - i * (70 / Math.max(1, sectors.length))}%`,
                background: i === 0 ? color : `color-mix(in oklab, ${color} ${70 - i * 12}%, transparent)`,
              }} />
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** History chart: founding year → 2026. Only sourced points are plotted;
    the dashed connector spans years with no published data (a gap, not data). */
export function HistoryChart({ founded, points, color }: {
  founded: number;
  points: { year: number; value: number; display: string }[];
  color: string;
}) {
  const [active, setActive] = useState(points.length - 1);
  const end = 2026;
  const max = Math.max(...points.map((p) => p.value));
  const x = (year: number) => ((year - founded) / (end - founded)) * 100;
  const y = (value: number) => 88 - (value / max) * 72;
  const point = points[active];
  const ticks = [founded, Math.round((founded + end) / 2), end];
  return (
    <div>
      <div className="mb-2 flex items-baseline gap-3">
        <span className="font-display text-2xl font-bold tabular-nums text-white">{point.display}</span>
        <span className="text-sm tabular-nums text-[var(--text-secondary)]">{Math.floor(point.year)}</span>
      </div>
      <div className="relative h-48" role="img" aria-label={`Sejarah ${founded}–${end}: ${points.map((p) => `${Math.floor(p.year)} ${p.display}`).join(", ")}`}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <line x1="0" y1="88" x2="100" y2="88" stroke="var(--border-strong)" strokeWidth="0.4" />
          {points.length > 1 ? (
            <polyline fill="none" stroke={color} strokeWidth="0.8" strokeDasharray="2 1.6" vectorEffect="non-scaling-stroke"
              points={points.map((p) => `${x(p.year)},${y(p.value)}`).join(" ")} />
          ) : null}
        </svg>
        <span className="absolute -translate-x-1/2 text-center" style={{ left: "0%", bottom: 0 }}>
          <span className="block size-2 rounded-full border-2" style={{ borderColor: color }} />
        </span>
        {points.map((p, i) => (
          <button key={`${p.year}-${p.display}`} type="button" onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}
            aria-label={`${Math.floor(p.year)}: ${p.display}`} aria-pressed={i === active}
            className="group absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center"
            style={{ left: `${x(p.year)}%`, top: `${y(p.value)}%` }}>
            <span className="rounded-full transition-all" style={{
              width: i === active ? 14 : 10, height: i === active ? 14 : 10,
              background: i === active ? color : `color-mix(in oklab, ${color} 55%, transparent)`,
              boxShadow: i === active ? `0 0 0 5px color-mix(in oklab, ${color} 25%, transparent)` : undefined,
            }} />
            <span className={`absolute -top-4 whitespace-nowrap text-[11px] font-bold tabular-nums transition-opacity ${i === active ? "text-white opacity-100" : "opacity-0 group-hover:opacity-70"}`}>{p.display}</span>
          </button>
        ))}
        <div className="absolute inset-x-0 bottom-0 flex justify-between text-[11px] tabular-nums text-[var(--text-muted)]">
          {ticks.map((t) => <span key={t}>{t}{t === founded ? " · berdiri" : ""}</span>)}
        </div>
      </div>
      <p className="mt-1 text-[11px] text-[var(--text-muted)]">Titik hanya pada tahun dengan data terpublikasi; garis putus-putus adalah jeda tanpa data.</p>
    </div>
  );
}
