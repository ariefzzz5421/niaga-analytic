export type Figure = { label: string; value: string; source: string };
export type Sector = { name: string; value?: number; display?: string };
export type ChartPoint = { label: string; value: number; display: string };

export type Marketplace = {
  slug: string;
  name: string;
  domain: string;
  color: string;
  founded: number;
  owner: string;
  hq: string;
  kind: string;
  summary: string;
  figures: Figure[];
  chartTitle: string;
  chartBasis: string;
  chart: ChartPoint[];
  sectorTitle: string;
  sectorBasis: string;
  sectors: Sector[];
  sources: { label: string; url: string }[];
};

export const MARKETPLACES: Marketplace[] = [
  {
    slug: "shopee", name: "Shopee", domain: "shopee.co.id", color: "#ee4d2d",
    founded: 2015, owner: "Sea Limited (NYSE: SE)", hq: "Singapura", kind: "Marketplace umum",
    summary: "Marketplace terbesar Indonesia. Masuk Desember 2015, kini menguasai lebih dari separuh GMV platform nasional; live commerce dan SPayLater jadi mesin pertumbuhan grup Sea.",
    figures: [
      { label: "Pangsa GMV Indonesia 2025", value: "54%", source: "Momentum Works 2026" },
      { label: "GMV Indonesia 2025 (turunan)", value: "±US$31,2 M", source: "54% × US$57,7 M · Momentum Works" },
      { label: "GMV grup FY2025", value: "US$127,4 M", source: "Sea Limited 2026" },
      { label: "Kunjungan web Okt 2026", value: "165,1 jt", source: "Semrush, web saja" },
    ],
    chartTitle: "Pangsa GMV platform Indonesia 2025", chartBasis: "Momentum Works 2026 · total platform US$57,7 M",
    chart: [
      { label: "Shopee", value: 54, display: "54%" },
      { label: "TikTok Shop + Tokopedia", value: 38, display: "38%" },
      { label: "Lazada", value: 6, display: "6%" },
      { label: "Lainnya (turunan)", value: 2, display: "±2%" },
    ],
    sectorTitle: "Sektor terlaris", sectorBasis: "Popularitas kategori, bukan pangsa GMV · Jubelio/Katadata 2025",
    sectors: [
      { name: "Fashion & Aksesori", value: 49, display: "49%" },
      { name: "Kecantikan & Perawatan", value: 41, display: "41%" },
      { name: "Gadget & Elektronik", value: 35, display: "35%" },
    ],
    sources: [{ label: "Momentum Works via e27", url: "https://e27.co" }, { label: "Sea Limited results", url: "https://www.sea.com" }],
  },
  {
    slug: "tokopedia", name: "Tokopedia", domain: "tokopedia.com", color: "#42b549",
    founded: 2009, owner: "TikTok/ByteDance 75,01% · GoTo 24,99%", hq: "Jakarta", kind: "Marketplace umum",
    summary: "Pionir marketplace Indonesia sejak 2009. Sejak Januari 2024 dikendalikan TikTok; storefront Tokopedia tetap berjalan berdampingan dengan Shop Tokopedia di aplikasi TikTok.",
    figures: [
      { label: "Pangsa GMV gabungan 2025", value: "38%", source: "Momentum Works 2026, bersama TikTok Shop" },
      { label: "Pangsa Tokopedia saja 2024", value: "23%", source: "Momentum Works" },
      { label: "GMV gabungan 2025 (turunan)", value: "±US$21,9 M", source: "38% × US$57,7 M" },
      { label: "Kunjungan web Okt 2026", value: "56,0 jt", source: "Semrush, web saja" },
    ],
    chartTitle: "Pangsa GMV Indonesia", chartBasis: "Momentum Works · 2024 terpisah, 2025 gabungan dengan TikTok Shop",
    chart: [
      { label: "Tokopedia 2024", value: 23, display: "23%" },
      { label: "TikTok Shop 2024", value: 11, display: "11%" },
      { label: "Gabungan 2025", value: 38, display: "38%" },
    ],
    sectorTitle: "Sektor terlaris", sectorBasis: "Peringkat kategori Tokopedia 1–25 Jan 2025 · urutan, bukan pangsa",
    sectors: [
      { name: "Makanan & Minuman" }, { name: "Peralatan & Rumah" }, { name: "Kesehatan" },
      { name: "Otomotif" }, { name: "Kebutuhan Rumah Tangga" },
    ],
    sources: [{ label: "Momentum Works", url: "https://momentum.asia" }, { label: "GoTo Group", url: "https://www.gotocompany.com" }],
  },
  {
    slug: "tiktok-shop", name: "TikTok Shop", domain: "tiktok.com", color: "#fe2c55",
    founded: 2021, owner: "ByteDance", hq: "Singapura / Los Angeles", kind: "Social commerce",
    summary: "Indonesia adalah pasar pertama TikTok Shop (2021). Sempat ditutup Oktober 2023, kembali lewat akuisisi Tokopedia; kini pasar terbesar kedua TikTok Shop di dunia setelah AS.",
    figures: [
      { label: "GMV Indonesia 2025", value: "US$13,1 M", source: "Momentum Works 2026" },
      { label: "Pangsa gabungan 2025", value: "38%", source: "Momentum Works, bersama Tokopedia" },
      { label: "GMV Asia Tenggara 2025", value: "US$45,6 M", source: "Momentum Works 2026" },
      { label: "Jangkauan iklan TikTok ID", value: "180 jt", source: "DataReportal, akhir 2025, usia 18+" },
    ],
    chartTitle: "GMV TikTok Shop 2025", chartBasis: "Momentum Works 2026 · US$ miliar",
    chart: [
      { label: "Indonesia", value: 13.1, display: "US$13,1 M" },
      { label: "Asia Tenggara", value: 45.6, display: "US$45,6 M" },
      { label: "SEA + Tokopedia", value: 54.6, display: "±US$54,6 M" },
    ],
    sectorTitle: "Sektor terlaris", sectorBasis: "Kategori teratas Indonesia 2025 · Statista/Involve Asia, urutan bukan pangsa",
    sectors: [
      { name: "Kecantikan & Perawatan" }, { name: "Fashion" }, { name: "Makanan & FMCG" },
      { name: "Rumah & Dapur" }, { name: "Elektronik" },
    ],
    sources: [{ label: "Momentum Works", url: "https://momentum.asia" }, { label: "DataReportal", url: "https://datareportal.com" }],
  },
  {
    slug: "lazada", name: "Lazada", domain: "lazada.co.id", color: "#4854d8",
    founded: 2012, owner: "Alibaba Group", hq: "Singapura", kind: "Marketplace umum",
    summary: "Salah satu pasar peluncuran Lazada pada 2012, dikendalikan Alibaba sejak 2016. Pangsa Indonesia menyusut ke kisaran 6%, fokus ke LazMall dan efisiensi; grup mencatat EBITDA positif pertama Juli 2024.",
    figures: [
      { label: "Pangsa GMV Indonesia 2025", value: "±6%", source: "Momentum Works 2026" },
      { label: "GMV Indonesia 2025 (turunan)", value: "±US$3,5 M", source: "6% × US$57,7 M" },
      { label: "GMV grup 2025", value: "±US$18 M", source: "Momentum Works 2026" },
      { label: "Toko brand LazMall", value: "170 rb", source: "Lazada, Nov 2025" },
    ],
    chartTitle: "Pangsa GMV Indonesia", chartBasis: "Momentum Works",
    chart: [
      { label: "2024", value: 7, display: "±7%" },
      { label: "2025", value: 6, display: "±6%" },
    ],
    sectorTitle: "Sektor terlaris", sectorBasis: "Pertumbuhan penjualan 12.12 Des 2025 vs hari normal · Lazada Indonesia",
    sectors: [
      { name: "Kecantikan & Kebutuhan Rumah", value: 710, display: "+710%" },
      { name: "Fashion", value: 610, display: "+610%" },
      { name: "Rumah & Hobi", value: 540, display: "+540%" },
      { name: "Elektronik", value: 230, display: "+230%" },
    ],
    sources: [{ label: "Momentum Works", url: "https://momentum.asia" }, { label: "Alibaba Group", url: "https://www.alibabagroup.com" }],
  },
  {
    slug: "blibli", name: "Blibli", domain: "blibli.com", color: "#159bd7",
    founded: 2011, owner: "Grup Djarum (IDX: BELI)", hq: "Kudus / Jakarta", kind: "Marketplace + omnichannel",
    summary: "Marketplace grup Djarum yang tumbuh lewat elektronik konsumen dan jaringan toko fisik: 471 titik omnichannel termasuk Ranch Market dan Dekoruma, plus tiket.com untuk travel.",
    figures: [
      { label: "Pendapatan FY2025", value: "Rp22,36 T", source: "Laporan audited BELI, +34% yoy" },
      { label: "Pendapatan 9M2026", value: "Rp22,24 T", source: "Keterbukaan BELI, +46% yoy" },
      { label: "TPV 9M2026", value: "Rp67,2 T", source: "Keterbukaan BELI, +11% yoy" },
      { label: "Toko omnichannel", value: "471", source: "Turunan, Sep 2026" },
    ],
    chartTitle: "Pendapatan bersih", chartBasis: "Keterbukaan PT Global Digital Niaga Tbk · Rp triliun",
    chart: [
      { label: "FY2025", value: 22.36, display: "Rp22,36 T" },
      { label: "9M2026", value: 22.24, display: "Rp22,24 T" },
    ],
    sectorTitle: "Sektor terlaris", sectorBasis: "Kontribusi pendapatan 2025–2026 · rilis Blibli, urutan bukan pangsa",
    sectors: [
      { name: "Elektronik & Smartphone" }, { name: "Sport & Fashion" }, { name: "Travel (tiket.com)" },
      { name: "Rumah & Living (Dekoruma)" }, { name: "Grocery Premium (Ranch Market)" },
    ],
    sources: [{ label: "IDX: BELI", url: "https://www.idx.co.id" }, { label: "Blibli", url: "https://www.blibli.com" }],
  },
  {
    slug: "bukalapak", name: "Bukalapak", domain: "bukalapak.com", color: "#e31e52",
    founded: 2010, owner: "Grup Emtek (IDX: BUKA)", hq: "Jakarta Selatan", kind: "Gaming, Mitra, retail",
    summary: "Marketplace fisiknya ditutup bertahap sejak Februari 2025. Bukalapak kini hidup dari gaming (top-up dan item game), Mitra warung, retail, dan investasi — gaming menyumbang mayoritas pendapatan.",
    figures: [
      { label: "Pendapatan FY2025", value: "Rp6,51 T", source: "Laporan BUKA, +46% yoy" },
      { label: "Pendapatan H1 2026", value: "Rp3,99 T", source: "Laporan BUKA, +29% yoy" },
      { label: "Pengguna terdaftar 2023", value: "±130 jt", source: "Pra-pivot, Bukalapak" },
      { label: "Mitra UMKM 2023", value: "16,8 jt", source: "Pra-pivot, Bukalapak" },
    ],
    chartTitle: "Pendapatan per segmen FY2025", chartBasis: "Laporan BUKA · Rp triliun",
    chart: [
      { label: "Gaming", value: 5.34, display: "Rp5,34 T" },
      { label: "Mitra / O2O", value: 0.79, display: "Rp0,79 T" },
      { label: "Retail", value: 0.30, display: "Rp0,30 T" },
      { label: "Investasi", value: 0.07, display: "Rp0,07 T" },
    ],
    sectorTitle: "Sektor terlaris", sectorBasis: "Pangsa pendapatan FY2025 (turunan dari laporan segmen)",
    sectors: [
      { name: "Gaming", value: 82, display: "±82%" },
      { name: "Mitra / O2O", value: 12, display: "±12%" },
      { name: "Retail", value: 5, display: "±5%" },
      { name: "Investasi (BMoney)", value: 1, display: "±1%" },
    ],
    sources: [{ label: "IDX: BUKA", url: "https://www.idx.co.id" }, { label: "Bukalapak", url: "https://www.bukalapak.com" }],
  },
  {
    slug: "zalora", name: "Zalora", domain: "zalora.co.id", color: "#e8e8e8",
    founded: 2012, owner: "Global Fashion Group", hq: "Singapura", kind: "Fashion e-commerce",
    summary: "Spesialis fashion Asia Tenggara sejak 2012. Grup GFG mencatat EBITDA positif setahun penuh pertama pada FY2025; Indonesia menyumbang €35,1 juta pendapatan, kelima terbesar di grup.",
    figures: [
      { label: "Pendapatan Indonesia FY2025", value: "€35,1 jt", source: "Global Fashion Group" },
      { label: "NMV Asia Tenggara FY2025", value: "€222,4 jt", source: "Global Fashion Group" },
      { label: "NMV grup FY2025", value: "€1.041,6 jt", source: "Global Fashion Group" },
      { label: "Pelanggan aktif grup", value: "7,3 jt", source: "FY2025, GFG" },
    ],
    chartTitle: "NMV Global Fashion Group", chartBasis: "Laporan GFG · € juta",
    chart: [
      { label: "Asia Tenggara FY2025", value: 222.4, display: "€222,4 jt" },
      { label: "Grup FY2025", value: 1041.6, display: "€1.041,6 jt" },
    ],
    sectorTitle: "Sektor terlaris", sectorBasis: "Pangsa NMV Asia Tenggara FY2025 · GFG via Edison; sisa kategori tidak dirinci",
    sectors: [
      { name: "Sport", value: 30, display: "30%" },
      { name: "Aksesori", value: 20, display: "20%" },
    ],
    sources: [{ label: "Global Fashion Group", url: "https://global-fashion-group.com" }],
  },
  {
    slug: "sociolla", name: "Sociolla", domain: "sociolla.com", color: "#e75480",
    founded: 2015, owner: "General Atlantic 54% (Des 2025)", hq: "Jakarta Barat", kind: "Beauty omnichannel",
    summary: "Ritel kecantikan omnichannel terbesar Indonesia: 200+ toko, aplikasi SOCO 7 juta pengguna, dan brand lokal mengisi 55% assortment. Ekspansi ke Singapura mulai November 2026.",
    figures: [
      { label: "Toko di Indonesia", value: "200+", source: "Sociolla, Nov 2026" },
      { label: "Pengguna aplikasi SOCO", value: "7 jt", source: "Sociolla, Jan 2025" },
      { label: "Pendapatan 2025", value: "US$52,7 jt", source: "Entitas Singapura, Tech in Asia" },
      { label: "Brand lokal", value: "180+", source: "Sociolla, Jun 2026" },
    ],
    chartTitle: "Jumlah toko Indonesia", chartBasis: "Rilis Sociolla",
    chart: [
      { label: "Awal 2025", value: 100, display: "100" },
      { label: "Jan 2026", value: 150, display: "150" },
      { label: "Jul 2026", value: 180, display: "180+" },
      { label: "Nov 2026", value: 200, display: "200+" },
    ],
    sectorTitle: "Sektor terlaris", sectorBasis: "Pertumbuhan pembelian 2026 · data internal Sociolla Awards",
    sectors: [
      { name: "Fragrance", value: 144, display: "+144%" },
      { name: "Makeup", value: 44, display: "+44%" },
      { name: "Hair Care", value: 20, display: "+20%" },
      { name: "Skincare", value: 17, display: "+17%" },
      { name: "Body Care", value: 11, display: "+11%" },
    ],
    sources: [{ label: "Sociolla", url: "https://www.sociolla.com" }, { label: "Tech in Asia", url: "https://www.techinasia.com" }],
  },
  {
    slug: "bhinneka", name: "Bhinneka", domain: "bhinneka.com", color: "#f26522",
    founded: 1999, owner: "Hendrik Tio & keluarga", hq: "Jakarta Pusat", kind: "IT & B2B/B2G",
    summary: "Toko online IT tertua Indonesia (1999, perusahaan sejak 1993). Kekuatannya pengadaan B2B dan pemerintah: toko online pertama di e-Katalog LKPP sejak 2015, 500+ instansi dilayani.",
    figures: [
      { label: "Penjualan tahunan", value: ">Rp1 T", source: "CEO via MIX, Feb 2019" },
      { label: "Pelanggan B2B+B2G", value: "40 rb", source: "2019" },
      { label: "Instansi dilayani", value: "500+", source: "Bhinneka, sejak 2015" },
      { label: "Paket pengadaan selesai", value: "700 rb+", source: "Bhinneka, s.d. 2022" },
    ],
    chartTitle: "Komposisi penjualan per segmen", chartBasis: "Feb 2019, data terakhir yang dipublikasikan",
    chart: [
      { label: "B2G Pemerintah", value: 50, display: "50%" },
      { label: "B2B Korporat", value: 30, display: "30%" },
      { label: "B2C Konsumen", value: 20, display: "20%" },
    ],
    sectorTitle: "Sektor terlaris", sectorBasis: "Bisnis inti terverifikasi · MIX 2019, urutan bukan pangsa",
    sectors: [
      { name: "Komputer, IT & Elektronik (3C)" }, { name: "PC, Laptop & Gadget" },
      { name: "Peralatan Kantor & Printer" }, { name: "MRO & Furnitur Kantor" },
      { name: "Solusi Bisnis & Servis" },
    ],
    sources: [{ label: "Bhinneka", url: "https://www.bhinneka.com" }],
  },
  {
    slug: "ralali", name: "Ralali", domain: "ralali.com", color: "#00a651",
    founded: 2013, owner: "PT Raksasa Laju Lintang", hq: "Jabodetabek", kind: "B2B marketplace",
    summary: "Marketplace B2B untuk UMKM dan korporat sejak 2013: kebutuhan MRO, retail, resto, dan otomotif. Desember 2025 bermitra dengan Alibaba.com untuk sourcing lintas negara.",
    figures: [
      { label: "Pengguna bisnis", value: ">1,5 jt", source: "Deck Ralali, Mar 2022" },
      { label: "SKU katalog", value: ">500 rb", source: "Deck Ralali, Mar 2022" },
      { label: "Vendor", value: "±22 rb", source: "Studi kasus, ±2022" },
      { label: "Valuasi Series D", value: ">US$168 jt", source: "2022, tidak resmi" },
    ],
    chartTitle: "Skala platform Mar 2022", chartBasis: "Deck Ralali · ribu unit",
    chart: [
      { label: "Pengguna bisnis", value: 1500, display: ">1,5 jt" },
      { label: "SKU", value: 500, display: ">500 rb" },
      { label: "Transaksi", value: 1700, display: "1,7 jt+" },
    ],
    sectorTitle: "Sektor terlaris", sectorBasis: "Komposisi pengguna bisnis 2019, bukan pangsa penjualan",
    sectors: [
      { name: "Retail & FMCG (BIG Mart)", value: 75, display: "75%" },
      { name: "Kuliner / HoReCa (BIG Resto)", value: 9.5, display: "9,5%" },
      { name: "Otomotif (BIG Auto)", value: 4.5, display: "4,5%" },
    ],
    sources: [{ label: "Ralali", url: "https://www.ralali.com" }],
  },
];

export function getMarketplace(slug: string): Marketplace | null {
  return MARKETPLACES.find((m) => m.slug === slug) ?? null;
}
