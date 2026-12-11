"use client";

import { Check, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MARKETPLACES, type Marketplace } from "@/data/marketplaces";
import { MarketplaceLogo } from "./MarketplaceLogo";

/** Compact Dropdown Box (v22) to switch marketplace endpoint. */
export function MarketplaceSwitcher({ current }: { current: Marketplace }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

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

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Marketplace: ${current.name}. Ganti marketplace`}
        className="flex min-h-11 items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-1)] py-1.5 pl-1.5 pr-3 transition-transform hover:border-[var(--border-strong)] active:scale-95"
      >
        <MarketplaceLogo m={current} size={32} imgSize={18} />
        <span className="text-left leading-tight">
          <span className="block text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">Marketplace</span>
          <span className="block text-sm font-bold tabular-nums text-white">{current.name}</span>
        </span>
        <ChevronDown className={`size-4 text-[var(--text-muted)] transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open ? (
        <ul
          role="listbox"
          aria-label="Pilih marketplace"
          className="absolute right-0 z-50 mt-2 max-h-[70vh] w-60 overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface-1)] p-1.5 shadow-2xl"
        >
          {MARKETPLACES.map((m) => {
            const active = m.slug === current.slug;
            return (
              <li key={m.slug}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    setOpen(false);
                    if (!active) router.push(`/marketplace/${m.slug}`);
                  }}
                  className={`flex min-h-11 w-full items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition-colors ${active ? "bg-[var(--accent-soft)]" : "hover:bg-[var(--surface-2)]"}`}
                >
                  <MarketplaceLogo m={m} size={32} imgSize={18} />
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate text-sm font-bold ${active ? "text-white" : "text-[var(--text-secondary)]"}`}>{m.name}</span>
                    <span className="block truncate text-[11px] text-[var(--text-muted)]">{m.kind} · {m.founded}</span>
                  </span>
                  {active ? <Check className="size-4 shrink-0 text-[var(--accent)]" /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
