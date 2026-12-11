import type { MetadataRoute } from "next";
import { MARKETPLACES } from "@/data/marketplaces";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://niaga-analytic.vercel.app";
  return [
    { url: `${base}/` },
    { url: `${base}/kalkulator` },
    { url: `${base}/analytics` },
    { url: `${base}/panduan` },
    ...MARKETPLACES.map((m) => ({ url: `${base}/marketplace/${m.slug}` })),
  ];
}
