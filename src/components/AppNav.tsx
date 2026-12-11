"use client";

import { useEffect, useState } from "react";
import { BarChart3, BookOpen, Calculator, Github, LayoutGrid, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MARKETPLACES } from "@/data/marketplaces";
import { MarketplaceLogo } from "./MarketplaceLogo";

const MAIN = [
  { href: "/", label: "Pasar", icon: LayoutGrid },
  { href: "/kalkulator", label: "Kalkulator", icon: Calculator },
  { href: "/analytics", label: "Analisis Toko", icon: BarChart3 },
  { href: "/panduan", label: "Panduan", icon: BookOpen },
];

/**
 * Routing: permanent icon sidebar on desktop; on phone a single menu
 * button opens the same routing as an overlay drawer so content keeps
 * the full width.
 */
export function AppNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Close on route change, Esc, and lock body scroll while open.
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const iconItem = (href: string, label: string, node: React.ReactNode) => {
    const active = isActive(href);
    return (
      <Link key={href} href={href} title={label} aria-label={label} aria-current={active ? "page" : undefined}
        className={`group relative grid size-12 place-items-center rounded-2xl transition-transform active:scale-95 ${active ? "bg-[var(--accent-soft)] text-white" : "text-[var(--text-secondary)] hover:bg-[var(--surface-2)] hover:text-white"}`}>
        {node}
        <span className="pointer-events-none absolute left-full z-50 ml-3 hidden whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface-3)] px-2.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-xl transition-opacity group-hover:opacity-100 md:block">{label}</span>
        {active ? <span className="absolute -left-[13px] h-6 w-1 rounded-full bg-[var(--accent)]" /> : null}
      </Link>
    );
  };

  const drawerItem = (href: string, label: string, node: React.ReactNode, sub?: string) => {
    const active = isActive(href);
    return (
      <Link key={href} href={href} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}
        className={`flex min-h-[52px] items-center gap-3 rounded-2xl px-3 py-2 transition-transform active:scale-[0.98] ${active ? "bg-[var(--accent-soft)] text-white" : "text-[var(--text-secondary)] hover:bg-[var(--surface-2)] hover:text-white"}`}>
        <span className="grid size-10 shrink-0 place-items-center">{node}</span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold">{label}</span>
          {sub ? <span className="block truncate text-xs text-[var(--text-muted)]">{sub}</span> : null}
        </span>
        {active ? <span className="ml-auto size-2 shrink-0 rounded-full bg-[var(--accent)]" /> : null}
      </Link>
    );
  };

  return (
    <>
      {/* Desktop: permanent icon sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-[76px] flex-col items-center border-r border-[var(--border)] bg-[var(--plane)] py-4 md:flex" aria-label="Navigasi utama">
        <Link href="/" aria-label="Niaga Analytics" className="grid size-11 place-items-center rounded-2xl bg-[var(--accent)] font-display text-lg font-black text-[#0b0e0d] transition-transform active:scale-95">N</Link>
        <nav className="mt-6 flex flex-col items-center gap-1.5">
          {MAIN.map((m) => iconItem(m.href, m.label, <m.icon className="size-5" />))}
        </nav>
        <div className="my-4 h-px w-9 bg-[var(--border-strong)]" />
        <nav className="flex min-h-0 flex-1 flex-col items-center gap-1.5 overflow-y-auto pb-2 [scrollbar-width:none]" aria-label="Marketplace">
          {MARKETPLACES.map((m) => iconItem(`/marketplace/${m.slug}`, m.name, <MarketplaceLogo m={m} size={40} imgSize={24} />))}
        </nav>
        <a href="https://github.com/ariefzzz5421/niaga-analytic" target="_blank" rel="noreferrer noopener" title="GitHub" aria-label="GitHub" className="mt-3 grid size-12 place-items-center rounded-2xl text-[var(--text-muted)] transition-transform hover:bg-[var(--surface-2)] hover:text-white active:scale-95"><Github className="size-5" /></a>
      </aside>

      {/* Phone: single menu button */}
      <button type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="nav-drawer" aria-label="Buka menu navigasi"
        className="fixed left-4 top-4 z-[70] flex h-12 items-center gap-2.5 rounded-2xl border border-[var(--border-strong)] bg-[color-mix(in_oklab,var(--surface-1)_88%,transparent)] pl-2 pr-4 shadow-xl backdrop-blur-md transition-transform active:scale-95 md:hidden">
        <span className="grid size-8 place-items-center rounded-xl bg-[var(--accent)] font-display text-sm font-black text-[#0b0e0d]">N</span>
        <Menu className="size-5 text-white" />
        <span className="text-sm font-semibold text-white">Menu</span>
      </button>

      {/* Phone: backdrop + overlay drawer */}
      <div aria-hidden="true" onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[75] bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <aside id="nav-drawer" role="dialog" aria-modal="true" aria-label="Navigasi" inert={!open}
        className={`fixed inset-y-0 left-0 z-[80] flex w-[300px] max-w-[86vw] flex-col border-r border-[var(--border)] bg-[var(--plane)] shadow-2xl transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] md:hidden ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center gap-3 px-4 pb-2 pt-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[var(--accent)] font-display text-lg font-black text-[#0b0e0d]">N</span>
          <span className="min-w-0">
            <span className="block truncate font-display text-base font-bold text-white">Niaga Analytics</span>
            <span className="block truncate text-xs text-[var(--text-muted)]">Marketplace Indonesia dalam angka</span>
          </span>
          <button type="button" onClick={() => setOpen(false)} aria-label="Tutup menu"
            className="ml-auto grid size-11 shrink-0 place-items-center rounded-2xl text-[var(--text-secondary)] transition-transform hover:bg-[var(--surface-2)] hover:text-white active:scale-95">
            <X className="size-5" />
          </button>
        </div>
        <nav className="flex flex-col gap-1 px-3 pt-2" aria-label="Utama">
          {MAIN.map((m) => drawerItem(m.href, m.label, <m.icon className="size-5" />))}
        </nav>
        <div className="mx-4 my-3 h-px bg-[var(--border-strong)]" />
        <nav className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-3 pb-3" aria-label="Marketplace">
          {MARKETPLACES.map((m) => drawerItem(`/marketplace/${m.slug}`, m.name, <MarketplaceLogo m={m} size={40} imgSize={24} />, `${m.kind} · sejak ${m.founded}`))}
        </nav>
        <div className="border-t border-[var(--border)] px-3 py-2">
          <a href="https://github.com/ariefzzz5421/niaga-analytic" target="_blank" rel="noreferrer noopener"
            className="flex min-h-[48px] items-center gap-3 rounded-2xl px-3 text-sm font-semibold text-[var(--text-secondary)] transition-transform hover:bg-[var(--surface-2)] hover:text-white active:scale-[0.98]">
            <span className="grid size-10 place-items-center"><Github className="size-5" /></span> GitHub
          </a>
        </div>
      </aside>
    </>
  );
}
