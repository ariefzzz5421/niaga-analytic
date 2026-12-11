"use client";

import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck, Camera, CookingPot, Gamepad2, HandCoins, Megaphone, PackageCheck,
  Shirt, ShoppingBasket, Smartphone, Sparkles, Store, Truck, UserRoundPlus, Warehouse,
} from "lucide-react";
import Link from "next/link";
import { MARKETPLACES, USER_STATS } from "@/data/marketplaces";
import { MarketplaceLogo } from "./MarketplaceLogo";

/** Scroll-triggered reveal; respects prefers-reduced-motion. */
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(true); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(22px)",
        transition: `opacity 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}>
      {children}
    </div>
  );
}

const CATEGORIES = [
  { id: "fashion", label: "Fashion", icon: Shirt, picks: ["shopee", "tiktok-shop", "zalora"],
    why: "Fashion kategori teratas Shopee, dan TikTok Shop kuat di penjualan lewat video/live. Zalora khusus fashion — pembelinya memang mencari fashion, tapi pasarnya jauh lebih kecil." },
  { id: "beauty", label: "Kecantikan", icon: Sparkles, picks: ["tiktok-shop", "sociolla", "shopee"],
    why: "Kecantikan & perawatan nomor satu di TikTok Shop dan tumbuh paling cepat di Sociolla (fragrance +144%). Sociolla khusus beauty: kepercayaan tinggi, jangkauan lebih sempit." },
  { id: "food", label: "Makanan & FMCG", icon: ShoppingBasket, picks: ["tokopedia", "shopee", "ralali"],
    why: "Makanan & minuman kategori teratas Tokopedia. Untuk grosir ke warung/retail, Ralali memang B2B — bukan untuk pembeli satuan." },
  { id: "elektronik", label: "Elektronik & Gadget", icon: Smartphone, picks: ["blibli", "tokopedia", "bhinneka"],
    why: "Blibli kuat di elektronik/smartphone dan kepercayaan barang ori. Bhinneka untuk IT dan pembelian kantor/pemerintah, bukan retail umum." },
  { id: "rumah", label: "Rumah & Dapur", icon: CookingPot, picks: ["shopee", "tokopedia", "lazada"],
    why: "Rumah & dapur masuk lima besar TikTok Shop dan kategori besar di marketplace umum. Mulai dari Shopee/Tokopedia karena pembelinya paling banyak." },
  { id: "gaming", label: "Gaming & Digital", icon: Gamepad2, picks: ["bukalapak", "shopee"],
    why: "Bukalapak sekarang fokus gaming (±82% pendapatan 2025) setelah marketplace fisiknya ditutup Feb 2025. Untuk barang fisik umum, jangan mulai di sini." },
  { id: "b2b", label: "Grosir / B2B", icon: Warehouse, picks: ["ralali", "bhinneka"],
    why: "Ralali (>1,5 jt pengguna bisnis, 2022) dan Bhinneka (member >760 rb, 2023) memang untuk pembeli bisnis. Volume per transaksi besar, prosesnya lebih lambat dari retail." },
] as const;

/** Honest beginner trade-offs, grounded in the research data on each page. */
const VERDICTS: Record<string, { audience: string; fee: string; note: string }> = {
  shopee: { audience: "Terbesar: pangsa GMV 54% (2025), unduhan app ID ±440 jt", fee: "Admin s.d. 10% + Rp1.250/transaksi (resmi)", note: "Paling mudah dapat pembeli, persaingan paling keras. Pilihan aman untuk mulai." },
  tokopedia: { audience: "Besar: unduhan ±160 jt, kunjungan web 56,0 jt/bln", fee: "Layanan s.d. 10% kategori umum (resmi)", note: "Pembeli datang dengan niat mencari. Cocok untuk produk yang dicari lewat kata kunci." },
  "tiktok-shop": { audience: "Tumbuh tercepat: GMV ID US$0,7 M (2021) → US$13,1 M (2025)", fee: "Estimasi ±10% kategori umum", note: "Jualan lewat konten/live. Tanpa mau bikin konten, platform ini berat." },
  lazada: { audience: "Menyusut: pangsa ±6% (2025)", fee: "Estimasi ±8% kategori umum", note: "Pembeli lebih sedikit, tapi persaingan juga lebih ringan. Bukan pilihan pertama." },
  blibli: { audience: "Menengah: unduhan ±51 jt, 471 toko omnichannel", fee: "Estimasi ±5% kategori umum", note: "Kepercayaan barang ori kuat, terutama elektronik. Seleksi seller lebih ketat." },
  bukalapak: { audience: "Marketplace fisik ditutup Feb 2025", fee: "—", note: "Sekarang gaming & Mitra. Jangan mulai jualan barang fisik umum di sini." },
  zalora: { audience: "Niche fashion: unduhan regional ±38 jt", fee: "—", note: "Khusus fashion. Bagus kalau brand fashion serius, kecil untuk pemula umum." },
  sociolla: { audience: "Niche beauty: unduhan ±3,1 jt, 200+ toko", fee: "—", note: "Khusus kecantikan, kepercayaan tinggi. Masuk lewat brand/distributor, bukan asal listing." },
  bhinneka: { audience: "B2B/B2G IT: member >760 rb (2023)", fee: "—", note: "Untuk IT dan pengadaan kantor/pemerintah. Bukan tempat mulai retail umum." },
  ralali: { audience: "B2B: >1,5 jt pengguna bisnis (2022)", fee: "—", note: "Grosir untuk warung & bisnis. Cocok kalau memang jualan partai." },
};

const STEPS = [
  { icon: Store, title: "Pilih satu platform dulu", body: "Jangan buka di semua tempat sekaligus. Satu platform, satu kategori, sampai penjualan pertama stabil. Pakai pemilih kategori di atas." },
  { icon: UserRoundPlus, title: "Buat akun seller & verifikasi", body: "Siapkan KTP, rekening bank atas nama sendiri, dan nomor HP aktif. Verifikasi biasanya selesai di hari yang sama." },
  { icon: BadgeCheck, title: "Rapikan toko", body: "Nama toko mudah dicari, logo jelas, deskripsi singkat: jual apa, kirim dari kota mana, jam operasional. Toko kosong tanpa info membuat pembeli ragu." },
  { icon: Camera, title: "Foto & listing produk", body: "Foto terang dari beberapa sisi, latar bersih. Judul berisi kata yang dicari pembeli. Deskripsi jujur: ukuran, bahan, isi paket, garansi kalau ada." },
  { icon: HandCoins, title: "Hitung harga setelah fee", body: "Harga jual harus menutup HPP + fee platform + biaya kirim subsidi kalau ada. Cek dulu di Kalkulator sebelum pasang harga." },
  { icon: Truck, title: "Atur pengiriman", body: "Aktifkan ekspedisi yang dekat dari lokasimu, atur berat & dimensi dengan benar (salah berat = selisih ongkir ditagih ke kamu), siapkan kemasan." },
  { icon: PackageCheck, title: "Kejar penjualan pertama", body: "Harga promo wajar untuk 10–20 pesanan pertama, balas chat cepat, kirim di hari yang sama. Rating awal menentukan toko mudah ditemukan atau tidak." },
  { icon: Megaphone, title: "Iklan belakangan", body: "Iklan hanya mempercepat produk yang sudah terbukti laku organik. Kalau belum ada penjualan, perbaiki foto, harga, dan judul dulu — bukan tambah budget iklan." },
];

export function PanduanClient() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>(CATEGORIES[0]);
  const bySlug = (slug: string) => MARKETPLACES.find((m) => m.slug === slug)!;

  return (
    <div className="mx-auto max-w-5xl">
      <Reveal>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Baru mulai jualan? <span className="italic text-[var(--accent)]">Mulai dari sini.</span>
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
          Sepuluh platform dibandingkan apa adanya: besar pembelinya, fee-nya, dan cocoknya untuk apa.
          Angka dari data riset di halaman tiap marketplace; yang tidak dipublikasikan ditandai —.
        </p>
      </Reveal>

      {/* Category picker */}
      <Reveal delay={80}>
        <section className="card mt-8 p-5">
          <h2 className="font-display text-xl font-bold">Kamu mau jualan apa?</h2>
          <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Kategori produk">
            {CATEGORIES.map((c) => (
              <button key={c.id} type="button" role="tab" aria-selected={cat.id === c.id} onClick={() => setCat(c)}
                className={`flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-all active:scale-95 ${cat.id === c.id ? "border-[var(--accent)] bg-[var(--accent-soft)] text-white" : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-secondary)] hover:text-white"}`}>
                <c.icon className="size-4" /> {c.label}
              </button>
            ))}
          </div>
          <div key={cat.id} className="animate-fade-up">
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">{cat.why}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {cat.picks.map((slug, i) => {
                const m = bySlug(slug);
                return (
                  <Link key={slug} href={`/marketplace/${slug}`}
                    className="group rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4 transition-transform active:scale-[0.98]">
                    <div className="flex items-center gap-3">
                      <MarketplaceLogo m={m} size={44} imgSize={26} />
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-white">{m.name}</p>
                        <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: m.color }}>
                          {i === 0 ? "Pilihan pertama" : `Alternatif ${i}`}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">{VERDICTS[slug].note}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Comparison */}
      <Reveal>
        <h2 className="mt-10 font-display text-2xl font-bold">Sepuluh platform, dibandingkan jujur</h2>
        <p className="mt-1 text-sm text-[var(--text-muted)]">Fee kategori umum dari data Kalkulator (resmi/estimasi ditandai). Detail tiap platform ada di halamannya.</p>
      </Reveal>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {MARKETPLACES.map((m, i) => (
          <Reveal key={m.slug} delay={(i % 2) * 70}>
            <Link href={`/marketplace/${m.slug}`} className="block h-full rounded-2xl border border-[var(--border)] bg-[var(--surface-1)] p-4 transition-transform active:scale-[0.99]">
              <div className="flex items-center gap-3">
                <MarketplaceLogo m={m} size={44} imgSize={26} />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">{m.name}</p>
                  <p className="truncate text-xs text-[var(--text-muted)]">{m.kind} · sejak {m.founded}</p>
                </div>
                <span className="ml-auto shrink-0 text-right">
                  <span className="block font-display text-lg font-bold tabular-nums text-white">{USER_STATS[m.slug]?.[0]?.value ?? "—"}</span>
                  <span className="block text-[10px] uppercase tracking-wide text-[var(--text-muted)]">unduhan Play</span>
                </span>
              </div>
              <dl className="mt-3 space-y-1.5 text-[13px] leading-relaxed">
                <div className="flex gap-2"><dt className="w-20 shrink-0 font-semibold text-[var(--text-muted)]">Pembeli</dt><dd className="text-[var(--text-secondary)]">{VERDICTS[m.slug].audience}</dd></div>
                <div className="flex gap-2"><dt className="w-20 shrink-0 font-semibold text-[var(--text-muted)]">Fee</dt><dd className="text-[var(--text-secondary)]">{VERDICTS[m.slug].fee}</dd></div>
                <div className="flex gap-2"><dt className="w-20 shrink-0 font-semibold text-[var(--text-muted)]">Catatan</dt><dd className="text-[var(--text-secondary)]">{VERDICTS[m.slug].note}</dd></div>
              </dl>
            </Link>
          </Reveal>
        ))}
      </div>

      {/* Steps */}
      <Reveal>
        <h2 className="mt-12 font-display text-2xl font-bold">Cara setup, langkah demi langkah</h2>
      </Reveal>
      <ol className="relative mt-6 space-y-3">
        <span aria-hidden="true" className="absolute bottom-6 left-[27px] top-6 w-px bg-[var(--border-strong)]" />
        {STEPS.map((step, i) => (
          <Reveal key={step.title} delay={i * 40}>
            <li className="relative flex gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-1)] p-4 sm:p-5">
              <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <step.icon className="size-6" />
                <span className="absolute -right-1.5 -top-1.5 grid size-6 place-items-center rounded-full bg-[var(--accent)] text-xs font-black text-[#0b0e0d]">{i + 1}</span>
              </span>
              <div className="min-w-0 pt-1">
                <h3 className="font-display text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step.body}{" "}
                  {i === 4 ? <Link href="/kalkulator" className="font-semibold text-[var(--accent)] underline-offset-2 hover:underline">Buka Kalkulator →</Link> : null}
                </p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>

      <Reveal>
        <p className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface-1)] p-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          Ringkasnya: untuk kebanyakan pemula, mulai di <strong className="text-white">Shopee</strong> (pembeli terbanyak) atau{" "}
          <strong className="text-white">Tokopedia</strong> (pembeli berbasis pencarian). Pilih <strong className="text-white">TikTok Shop</strong> hanya
          kalau siap bikin konten. Platform niche (Zalora, Sociolla, Bhinneka, Ralali) masuk akal kalau produkmu memang khusus.
        </p>
      </Reveal>
    </div>
  );
}
