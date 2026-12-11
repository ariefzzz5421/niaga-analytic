"use client";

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

/** Best-selling sector ranking. Values only where a source publishes them. */
export function SectorBars({ sectors, color }: { sectors: Sector[]; color: string }) {
  const max = Math.max(...sectors.map((s) => s.value ?? 0), 1);
  return (
    <ol className="flex flex-col gap-3">
      {sectors.map((sector, i) => (
        <li key={sector.name} className="flex items-center gap-3">
          <span className="w-6 shrink-0 text-right font-display text-sm font-bold tabular-nums" style={{ color: i === 0 ? color : "var(--text-muted)" }}>{i + 1}</span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-3">
              <span className={`truncate text-sm ${i === 0 ? "font-bold text-white" : "text-[var(--text-secondary)]"}`}>{sector.name}</span>
              {sector.display ? <span className="shrink-0 text-sm font-bold tabular-nums text-white">{sector.display}</span> : null}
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
