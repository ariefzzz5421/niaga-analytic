"use client";

import { useState } from "react";
import type { Marketplace } from "@/data/marketplaces";

/**
 * v22 logo pipeline: Simple Icons → official brand asset → hi-res favicon
 * → designed monogram tile. Sociolla/Bhinneka only publish a 16px favicon
 * (blurry at any size), so they get a clean brand-color monogram instead.
 * Zalora uses its official SVG tile so the Z is never cropped.
 */
const SIMPLE_ICONS: Record<string, string> = {
  shopee: "shopee",
  "tiktok-shop": "tiktok",
  blibli: "blibli",
  bukalapak: "bukalapak",
};

const OFFICIAL: Record<string, string[]> = {
  zalora: ["https://static-id.zacdn.com/next-assets/static-assets/images/fav/favicon.svg"],
};

const MONOGRAM_ONLY = new Set(["sociolla", "bhinneka"]);

export function MarketplaceLogo({ m, size = 40, imgSize = 24 }: { m: Marketplace; size?: number; imgSize?: number }) {
  const simple = SIMPLE_ICONS[m.slug];
  const sources = MONOGRAM_ONLY.has(m.slug)
    ? []
    : [
        ...(simple ? [`https://cdn.simpleicons.org/${simple}/${m.color.replace("#", "")}`] : []),
        ...(OFFICIAL[m.slug] ?? []),
        ...(simple || OFFICIAL[m.slug]
          ? []
          : [`https://www.google.com/s2/favicons?domain=${m.domain}&sz=128`]),
      ];
  const [step, setStep] = useState(0);
  const src = sources[step];
  // Official tile assets (Zalora) carry their own background — fill the tile.
  const fillTile = Boolean(OFFICIAL[m.slug]?.includes(src ?? ""));

  if (!src) {
    return (
      <span
        className="relative grid shrink-0 place-items-center overflow-hidden rounded-xl border border-white/10"
        style={{
          width: size,
          height: size,
          background: `linear-gradient(145deg, ${m.color}, color-mix(in oklab, ${m.color} 55%, #000))`,
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25)",
        }}
        aria-hidden="true"
      >
        <span className="font-display font-black leading-none text-white" style={{ fontSize: Math.round(size * 0.46) }}>
          {m.name.charAt(0)}
        </span>
        <span className="absolute bottom-[18%] right-[16%] rounded-full bg-white/80" style={{ width: Math.max(3, size * 0.08), height: Math.max(3, size * 0.08) }} />
      </span>
    );
  }

  return (
    <span
      className="relative grid shrink-0 place-items-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)]"
      style={{ width: size, height: size, boxShadow: `inset 0 -3px 0 ${m.color}` }}
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={fillTile ? size : imgSize}
        height={fillTile ? size : imgSize}
        loading="lazy"
        className="object-contain"
        style={
          fillTile
            ? { width: size, height: size }
            : { width: imgSize, height: imgSize, maxWidth: "78%", maxHeight: "78%" }
        }
        onError={() => setStep((s) => s + 1)}
      />
    </span>
  );
}
