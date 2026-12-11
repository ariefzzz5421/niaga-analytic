"use client";

import { useState } from "react";
import type { Marketplace } from "@/data/marketplaces";

/** v22 logo pipeline: Simple Icons → domain favicon → monogram. */
const SIMPLE_ICONS: Record<string, string> = {
  shopee: "shopee",
  "tiktok-shop": "tiktok",
  blibli: "blibli",
  bukalapak: "bukalapak",
};

export function MarketplaceLogo({ m, size = 40, imgSize = 22 }: { m: Marketplace; size?: number; imgSize?: number }) {
  const simple = SIMPLE_ICONS[m.slug];
  const sources = [
    ...(simple ? [`https://cdn.simpleicons.org/${simple}/${m.color.replace("#", "")}`] : []),
    `https://www.google.com/s2/favicons?domain=${m.domain}&sz=128`,
  ];
  const [step, setStep] = useState(0);
  const src = sources[step];

  return (
    <span
      className="relative grid shrink-0 place-items-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)]"
      style={{ width: size, height: size, boxShadow: `inset 0 -3px 0 ${m.color}` }}
      aria-hidden="true"
    >
      <span className="absolute inset-0 grid place-items-center font-display text-sm font-bold" style={{ color: m.color }}>
        {m.name.charAt(0)}
      </span>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          width={imgSize}
          height={imgSize}
          loading="lazy"
          className="relative z-10 object-contain"
          style={{ width: imgSize, height: imgSize }}
          onError={() => setStep((s) => s + 1)}
        />
      ) : null}
    </span>
  );
}
