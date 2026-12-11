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
  historyTitle: string;
  historyBasis: string;
  history: { year: number; value: number; display: string }[];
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
      { label: "Pangsa GMV Indonesia 2024", value: "46%", source: "Momentum Works" },
      { label: "Kunjungan web Okt 2026", value: "165,1 jt", source: "Semrush, web saja" },
    ],
    chartTitle: "Kunjungan web shopee.co.id", chartBasis: "Semrush 2026 · web saja, juta kunjungan/bulan",
    chart: [
      { label: "Agu 2026", value: 174.6, display: "174,6 jt" },
      { label: "Sep 2026", value: 147.8, display: "147,8 jt" },
      { label: "Okt 2026", value: 165.1, display: "165,1 jt" },
    ],
    historyTitle: "GMV Shopee Indonesia sejak berdiri", historyBasis: "Momentum Works · 2022 terpublikasi; 2023–2025 turunan pangsa × total platform; tahun lain tidak dipublikasikan",
    history: [{ year: 2022, value: 18.6, display: "US$18,6 M" }, { year: 2023, value: 21.5, display: "±US$21,5 M" }, { year: 2024, value: 26.0, display: "±US$26,0 M" }, { year: 2025, value: 31.2, display: "±US$31,2 M" }],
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
      { label: "GMV Tokopedia saja 2025", value: "±US$9 M", source: "Momentum Works 2026 via laporan sekunder" },
      { label: "GMV Tokopedia saja 2024 (turunan)", value: "±US$13,0 M", source: "23% × US$56,5 M · Momentum Works" },
      { label: "Pangsa GMV Indonesia 2024", value: "23%", source: "Momentum Works, tahun terakhir terpisah" },
      { label: "Kunjungan web Okt 2026", value: "56,0 jt", source: "Semrush, web saja" },
    ],
    chartTitle: "GMV Tokopedia saja", chartBasis: "Momentum Works · US$ miliar, 2024 turunan dari pangsa",
    chart: [
      { label: "2024 (turunan)", value: 13.0, display: "±US$13,0 M" },
      { label: "2025", value: 9.0, display: "±US$9 M" },
    ],
    historyTitle: "GMV Tokopedia saja sejak berdiri", historyBasis: "Momentum Works · 2022 terpublikasi; 2023 turunan pangsa 30% × US$53,8 M; 2024 turunan pangsa 23%",
    history: [{ year: 2022, value: 18.1, display: "US$18,1 M" }, { year: 2023, value: 16.1, display: "±US$16,1 M" }, { year: 2024, value: 13.0, display: "±US$13,0 M" }, { year: 2025, value: 9.0, display: "±US$9 M" }],
    sectorTitle: "Sektor terlaris", sectorBasis: "Peringkat kategori Tokopedia 1–25 Jan 2025 · urutan saja, persentase penjualan tidak dipublikasikan (—)",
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
      { label: "GMV Indonesia 2024", value: "US$6,2 M", source: "Momentum Works" },
      { label: "Pertumbuhan GMV ID 2025 (turunan)", value: "±+111%", source: "US$6,2 M → US$13,1 M" },
      { label: "Jangkauan iklan TikTok ID", value: "180 jt", source: "DataReportal, akhir 2025, usia 18+" },
    ],
    chartTitle: "GMV TikTok Shop Indonesia sejak 2021", chartBasis: "Momentum Works · 2021 turunan (≥70% GMV global US$951 jt, 36Kr); 2023 tidak dipublikasikan untuk Indonesia (sempat ditutup Okt–Des 2023)",
    chart: [
      { label: "2021", value: 0.7, display: "±US$0,7 M" },
      { label: "2022", value: 2.5, display: "US$2,5 M" },
      { label: "2024", value: 6.2, display: "US$6,2 M" },
      { label: "2025", value: 13.1, display: "US$13,1 M" },
    ],
    historyTitle: "GMV TikTok Shop Indonesia sejak muncul di Indonesia (2021)", historyBasis: "Momentum Works · US$ miliar; 2021 turunan ≥70% × US$951 jt global (36Kr); 2023 jeda — angka Indonesia tidak dipublikasikan, layanan ditutup Okt–Des 2023",
    history: [{ year: 2021, value: 0.7, display: "±US$0,7 M" }, { year: 2022, value: 2.5, display: "US$2,5 M" }, { year: 2024, value: 6.2, display: "US$6,2 M" }, { year: 2025, value: 13.1, display: "US$13,1 M" }],
    sectorTitle: "Sektor terlaris", sectorBasis: "Kategori teratas Indonesia 2025 · Statista/Involve Asia, urutan saja, persentase penjualan tidak dipublikasikan (—)",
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
      { label: "Pangsa GMV Indonesia 2024", value: "±7%", source: "Momentum Works" },
      { label: "Kunjungan web Okt 2026", value: "26,3 jt", source: "Semrush, web saja" },
    ],
    chartTitle: "Pangsa GMV Indonesia", chartBasis: "Momentum Works",
    chart: [
      { label: "2024", value: 7, display: "±7%" },
      { label: "2025", value: 6, display: "±6%" },
    ],
    historyTitle: "GMV Lazada Indonesia sejak berdiri", historyBasis: "Momentum Works · 2022 terpublikasi; 2023 jeda (pangsa Indonesia tidak dipublikasikan); 2024–2025 turunan pangsa × total platform",
    history: [{ year: 2022, value: 5.1, display: "US$5,1 M" }, { year: 2024, value: 4.0, display: "±US$4,0 M" }, { year: 2025, value: 3.5, display: "±US$3,5 M" }],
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
    historyTitle: "Pendapatan bersih sejak berdiri", historyBasis: "Keterbukaan PT Global Digital Niaga Tbk · Rp triliun",
    history: [{ year: 2024, value: 16.72, display: "Rp16,72 T" }, { year: 2025, value: 22.36, display: "Rp22,36 T" }, { year: 2026, value: 22.24, display: "Rp22,24 T (9M)" }],
    sectorTitle: "Sektor terlaris", sectorBasis: "Kontribusi pendapatan 2025–2026 · rilis Blibli, urutan saja, persentase penjualan tidak dipublikasikan (—)",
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
    historyTitle: "Pendapatan bersih sejak berdiri", historyBasis: "Laporan BUKA · Rp triliun",
    history: [{ year: 2024, value: 4.46, display: "Rp4,46 T" }, { year: 2025, value: 6.51, display: "Rp6,51 T" }, { year: 2026, value: 3.99, display: "Rp3,99 T (H1)" }],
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
    summary: "Spesialis fashion sejak 2012, beroperasi di Indonesia lewat PT Fashion Eservices Indonesia. Pendapatan Indonesia €35,1 juta pada FY2025, kontributor negara kelima terbesar bagi Global Fashion Group.",
    figures: [
      { label: "Pendapatan Indonesia FY2025", value: "€35,1 jt", source: "Global Fashion Group" },
      { label: "Kontributor negara terbesar", value: "Ke-5", source: "FY2025, GFG via Edison" },
      { label: "NMV Indonesia", value: "—", source: "Tidak dipublikasikan GFG" },
      { label: "Pelanggan aktif Indonesia", value: "—", source: "Tidak dipublikasikan GFG" },
    ],
    chartTitle: "Pendapatan Zalora Indonesia", chartBasis: "Global Fashion Group · € juta",
    chart: [
      { label: "FY2025", value: 35.1, display: "€35,1 jt" },
    ],
    historyTitle: "GMV Zalora Indonesia sejak berdiri", historyBasis: "Estimasi ECDB · US$ juta; pendapatan resmi ID FY2025 €35,1 jt",
    history: [{ year: 2024, value: 128, display: "±US$128 jt" }, { year: 2025, value: 124, display: "±US$124 jt" }],
    sectorTitle: "Kategori utama", sectorBasis: "Urutan kategori utama · persentase penjualan Indonesia tidak dipublikasikan (—)",
    sectors: [
      { name: "Sport" }, { name: "Fashion & Apparel" }, { name: "Aksesori" },
      { name: "Sepatu" }, { name: "Beauty" },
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
      { label: "SKU brand lokal aktif", value: "6.000+", source: "Sociolla, Jun 2026" },
      { label: "Brand lokal", value: "180+", source: "Sociolla, Jun 2026" },
    ],
    chartTitle: "Jumlah toko Indonesia", chartBasis: "Rilis Sociolla",
    chart: [
      { label: "Awal 2025", value: 100, display: "100" },
      { label: "Jan 2026", value: 150, display: "150" },
      { label: "Jul 2026", value: 180, display: "180+" },
      { label: "Nov 2026", value: 200, display: "200+" },
    ],
    historyTitle: "Jumlah toko Indonesia sejak berdiri", historyBasis: "Rilis Sociolla",
    history: [{ year: 2025, value: 100, display: "100 (awal 2025)" }, { year: 2026, value: 150, display: "150 (Jan 2026)" }, { year: 2026.5, value: 180, display: "180+ (Jul 2026)" }, { year: 2026.85, value: 200, display: "200+ (Nov 2026)" }],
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
    historyTitle: "Pelanggan bisnis sejak berdiri", historyBasis: "Klien perusahaan 2018 · pelanggan B2B+B2G 2019, basis berbeda",
    history: [{ year: 2018, value: 20, display: ">20 rb" }, { year: 2019, value: 40, display: "40 rb" }],
    sectorTitle: "Sektor terlaris", sectorBasis: "Bisnis inti terverifikasi · MIX 2019, urutan saja, persentase penjualan tidak dipublikasikan (—)",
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
    historyTitle: "Pengguna bisnis sejak berdiri", historyBasis: "Pelanggan 2017 (Wikipedia) · pengguna bisnis Mar 2022 (deck Ralali), basis berbeda",
    history: [{ year: 2017, value: 135, display: "135 rb" }, { year: 2022, value: 1500, display: ">1,5 jt" }],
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

/**
 * User/download stats per platform. Indonesia figure preferred; regional/
 * global labelled as such. "—" = not published, never estimated here.
 * Installs: AppBrain (Google Play data), Nov 2026. Web visits: Semrush
 * estimate, web only (excludes app), Oct 2026 unless noted.
 */
export const USER_STATS: Record<string, Figure[]> = {
  shopee: [
    { label: "Unduhan Google Play (app Indonesia)", value: "±440 jt", source: "AppBrain, Nov 2026" },
    { label: "Kunjungan web shopee.co.id / bulan", value: "165,1 jt", source: "Semrush, Okt 2026 · web saja" },
    { label: "Pengguna aktif bulanan Indonesia", value: "—", source: "Tidak dipublikasikan resmi" },
  ],
  tokopedia: [
    { label: "Unduhan Google Play", value: "±160 jt", source: "AppBrain, Nov 2026" },
    { label: "Kunjungan web tokopedia.com / bulan", value: "56,0 jt", source: "Semrush, Okt 2026 · web saja" },
    { label: "Pengguna aktif bulanan", value: "—", source: "Tidak dipublikasikan resmi" },
  ],
  "tiktok-shop": [
    { label: "Unduhan Google Play (global)", value: "±4,8 M", source: "AppBrain, Nov 2026 · aplikasi TikTok global" },
    { label: "Jangkauan iklan TikTok Indonesia 18+", value: "180 jt", source: "DataReportal, akhir 2025" },
    { label: "Pembeli aktif bulanan Indonesia", value: "—", source: "Tidak dipublikasikan ByteDance" },
  ],
  lazada: [
    { label: "Unduhan Google Play (app regional)", value: "±610 jt", source: "AppBrain, Nov 2026 · satu app Asia Tenggara" },
    { label: "Kunjungan web lazada.co.id / bulan", value: "26,3 jt", source: "Semrush, Okt 2026 · web saja" },
    { label: "Pengguna aktif bulanan Indonesia", value: "—", source: "Tidak dipublikasikan resmi" },
  ],
  blibli: [
    { label: "Unduhan Google Play", value: "±51 jt", source: "AppBrain, Nov 2026" },
    { label: "Kunjungan web blibli.com / bulan", value: "15,0 jt", source: "Semrush, Okt 2026 · web saja" },
    { label: "Pengguna aktif bulanan", value: "—", source: "Tidak dilaporkan di keterbukaan BELI" },
  ],
  bukalapak: [
    { label: "Unduhan Google Play", value: "±62 jt", source: "AppBrain, Nov 2026" },
    { label: "Pengguna terdaftar (pra-pivot)", value: "±130 jt", source: "Mei 2023, sebelum marketplace fisik ditutup" },
    { label: "Mitra UMKM terdaftar (pra-pivot)", value: "16,8 jt", source: "2023" },
  ],
  zalora: [
    { label: "Unduhan Google Play (app regional)", value: "±38 jt", source: "AppBrain, Nov 2026 · satu app Asia Tenggara" },
    { label: "Kunjungan / bulan (regional)", value: ">59 jt", source: "Klaim perusahaan Zalora, tanpa tanggal" },
    { label: "Pelanggan aktif Indonesia", value: "—", source: "Tidak dipublikasikan per negara" },
  ],
  sociolla: [
    { label: "Unduhan Google Play", value: "±3,1 jt", source: "AppBrain, Nov 2026" },
    { label: "Toko di Indonesia", value: "200+", source: "Nov 2026 · rilis Sociolla" },
    { label: "Pengguna terdaftar", value: "—", source: "Tidak dipublikasikan" },
  ],
  bhinneka: [
    { label: "Member terdaftar", value: ">760 rb", source: "2023" },
    { label: "Kunjungan web / bulan", value: "±5 jt", source: "2017 · data terakhir terpublikasi" },
    { label: "Pengguna aktif bulanan", value: "—", source: "Tidak dipublikasikan" },
  ],
  ralali: [
    { label: "Pengguna bisnis", value: ">1,5 jt", source: "Mar 2022 · deck Ralali, data keras terakhir" },
    { label: "Unduhan Google Play", value: "—", source: "Tidak ada angka terverifikasi" },
    { label: "Pengguna aktif bulanan", value: "—", source: "Tidak dipublikasikan" },
  ],
};

/**
 * Monthly web-visit series (Semrush estimate, web only, excludes app).
 * Only months actually published in the research pass; platforms without a
 * monthly series are absent and the UI says so instead of fabricating.
 */
export const MONTHLY_VISITS: Record<string, { basis: string; points: ChartPoint[] }> = {
  shopee: {
    basis: "Kunjungan web shopee.co.id per bulan · estimasi Semrush, web saja (tanpa app)",
    points: [
      { label: "Agu 2026", value: 174.63, display: "174,6 jt" },
      { label: "Sep 2026", value: 147.79, display: "147,8 jt" },
      { label: "Okt 2026", value: 165.14, display: "165,1 jt" },
    ],
  },
  tokopedia: {
    basis: "Kunjungan web tokopedia.com per bulan · estimasi Semrush, web saja (tanpa app); jeda antarperiode tidak diisi",
    points: [
      { label: "Mar 2025", value: 71.3, display: "71,3 jt" },
      { label: "Apr 2025", value: 64.9, display: "64,9 jt" },
      { label: "Sep 2026", value: 42.53, display: "42,5 jt" },
      { label: "Okt 2026", value: 55.99, display: "56,0 jt" },
    ],
  },
  lazada: {
    basis: "Kunjungan web lazada.co.id per bulan · estimasi Semrush, web saja (tanpa app); jeda antarperiode tidak diisi",
    points: [
      { label: "Apr 2025", value: 42, display: "42,0 jt" },
      { label: "Sep 2026", value: 14.15, display: "14,2 jt" },
      { label: "Okt 2026", value: 26.25, display: "26,3 jt" },
    ],
  },
  blibli: {
    basis: "Kunjungan web blibli.com per bulan · estimasi Semrush, web saja (tanpa app); baru satu bulan terpublikasi",
    points: [{ label: "Okt 2026", value: 14.97, display: "15,0 jt" }],
  },
  bukalapak: {
    basis: "Kunjungan web bukalapak.com per bulan · estimasi Semrush, web saja (tanpa app/Mitra/gaming)",
    points: [
      { label: "Agu 2026", value: 0.131, display: "131 rb" },
      { label: "Sep 2026", value: 0.154, display: "154 rb" },
      { label: "Okt 2026", value: 0.375, display: "375 rb" },
    ],
  },
};
