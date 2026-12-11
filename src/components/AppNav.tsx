"use client";

import { BarChart3, Calculator, Github, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MARKETPLACES } from "@/data/marketplaces";

const MAIN = [
  { href: "/", label: "Pasar", icon: LayoutGrid },
  { href: "/kalkulator", label: "Kalkulator", icon: Calculator },
  { href: "/analytics", label: "Analisis Toko", icon: BarChart3 },
];

function LogoMark({ slug, name, color, domain }: { slug: string; name: string; color: string; domain: string }) {
  return (
    <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)]" style={{ boxShadow: `inset 0 -3px 0 ${color}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`} alt="" width={22} height={22} loading="lazy" className="size-[22px] object-contain" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
      <span className="absolute inset-0 -z-0 grid place-items-center font-display text-sm font-bold" style={{ color }}>{name.charAt(0)}</span>
      <span className="sr-only">{slug}</span>
    </span>
  );
}

/** Icon sidebar routing — replaces the old wide left panel. */
export function AppNav() {
  const pathname = usePathname();
  const item = (href: string, label: string, node: React.ReactNode) => {
    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return (
      <Link key={href} href={href} title={label} aria-label={label} aria-current={active ? "page" : undefined}
        className={`group relative grid size-12 place-items-center rounded-2xl transition-transform active:scale-95 ${active ? "bg-[var(--accent-soft)] text-white" : "text-[var(--text-secondary)] hover:bg-[var(--surface-2)] hover:text-white"}`}>
        {node}
        <span className="pointer-events-none absolute left-full z-50 ml-3 hidden whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface-3)] px-2.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-xl transition-opacity group-hover:opacity-100 md:block">{label}</span>
        {active ? <span className="absolute -left-[13px] h-6 w-1 rounded-full bg-[var(--accent)]" /> : null}
      </Link>
    );
  };

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-[76px] flex-col items-center border-r border-[var(--border)] bg-[var(--plane)] py-4 md:flex" aria-label="Navigasi utama">
        <Link href="/" aria-label="Niaga Analytics" className="grid size-11 place-items-center rounded-2xl bg-[var(--accent)] font-display text-lg font-black text-[#0b0e0d] transition-transform active:scale-95">N</Link>
        <nav className="mt-6 flex flex-col items-center gap-1.5">
          {MAIN.map((m) => item(m.href, m.label, <m.icon className="size-5" />))}
        </nav>
        <div className="my-4 h-px w-9 bg-[var(--border-strong)]" />
        <nav className="flex min-h-0 flex-1 flex-col items-center gap-1.5 overflow-y-auto pb-2 [scrollbar-width:none]" aria-label="Marketplace">
          {MARKETPLACES.map((m) => item(`/marketplace/${m.slug}`, m.name, <LogoMark slug={m.slug} name={m.name} color={m.color} domain={m.domain} />))}
        </nav>
        <a href="https://github.com/ariefzzz5421/niaga-analytic" target="_blank" rel="noreferrer noopener" title="GitHub" aria-label="GitHub" className="mt-3 grid size-12 place-items-center rounded-2xl text-[var(--text-muted)] transition-transform hover:bg-[var(--surface-2)] hover:text-white active:scale-95"><Github className="size-5" /></a>
      </aside>

      <nav className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-1 overflow-x-auto border-t border-[var(--border)] bg-[var(--plane)]/95 px-2 py-2 [scrollbar-width:none] md:hidden" aria-label="Navigasi utama">
        {MAIN.map((m) => {
          const active = m.href === "/" ? pathname === "/" : pathname.startsWith(m.href);
          return (
            <Link key={m.href} href={m.href} aria-label={m.label} className={`grid size-11 shrink-0 place-items-center rounded-xl transition-transform active:scale-95 ${active ? "bg-[var(--accent-soft)] text-white" : "text-[var(--text-secondary)]"}`}>
              <m.icon className="size-5" />
            </Link>
          );
        })}
        <div className="mx-1 h-8 w-px shrink-0 bg-[var(--border-strong)]" />
        {MARKETPLACES.map((m) => {
          const href = `/marketplace/${m.slug}`;
          const active = pathname.startsWith(href);
          return (
            <Link key={m.slug} href={href} aria-label={m.name} className={`grid size-11 shrink-0 place-items-center rounded-xl transition-transform active:scale-95 ${active ? "bg-[var(--accent-soft)]" : ""}`}>
              <LogoMark slug={m.slug} name={m.name} color={m.color} domain={m.domain} />
            </Link>
          );
        })}
      </nav>
    </>
  );
}
