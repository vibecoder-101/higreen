"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const parts = [
  { id: "reservoir", title: "Nutrient reservoir", body: "Water is mixed with dissolved plant nutrients in a reservoir." },
  { id: "pump", title: "Pump & supply", body: "A pump carries the nutrient solution up to the growing channels." },
  { id: "channel", title: "Growing channel", body: "Plants sit in channels where a thin film of solution flows past their roots." },
  { id: "return", title: "Return flow", body: "Solution not taken up by the plants flows back to the reservoir to be recirculated." },
] as const;

type PartId = (typeof parts)[number]["id"];

/** Simplified, interactive diagram of a recirculating hydroponic (NFT-style) system. */
export function HydroDiagram() {
  const [active, setActive] = useState<PartId>("channel");
  const hl = (id: PartId) => (active === id ? 1 : 0.35);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      <figure className="rounded-md bg-white p-5 sm:p-8 lg:col-span-7">
        <svg viewBox="0 0 640 420" className="h-auto w-full" role="img" aria-labelledby="hydro-title hydro-desc">
          <title id="hydro-title">How a recirculating hydroponic system works</title>
          <desc id="hydro-desc">A reservoir of nutrient solution is pumped up to a sloped growing channel. Plants in the channel take up water and nutrients through their roots, and the remaining solution flows back to the reservoir.</desc>
          <defs>
            <linearGradient id="water" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--color-sage)" />
              <stop offset="1" stopColor="var(--color-sage)" />
            </linearGradient>
          </defs>

          {/* Channel */}
          <g opacity={hl("channel")} className="transition-opacity duration-500">
            <path d="M90 150 L560 182 L560 204 L90 172 Z" fill="#FAF9F0" stroke="var(--color-forest)" strokeWidth="2" />
            <path d="M92 166 L558 198" stroke="url(#water)" strokeWidth="6" strokeLinecap="round" />
            {[140, 230, 320, 410, 500].map((x) => {
              const y = 150 + ((x - 90) / 470) * 32;
              return (
                <g key={x} transform={`translate(${x} ${y})`}>
                  {/* roots */}
                  <path d="M0 18 q-6 14 -2 30 M0 18 q4 16 8 26 M0 18 q-12 10 -14 22" stroke="#6D4D2D" strokeWidth="1.6" fill="none" />
                  {/* net pot */}
                  <rect x="-10" y="-2" width="20" height="18" rx="3" fill="var(--color-botanical)" opacity="0.85" />
                  {/* leaves */}
                  <path d="M0 -2 C-26 -10 -30 -40 -6 -52 C0 -30 2 -16 0 -2Z" fill="var(--color-forest)" />
                  <path d="M0 -2 C26 -10 30 -42 6 -54 C0 -32 -2 -16 0 -2Z" fill="var(--color-botanical)" />
                  <path d="M0 -2 C-8 -20 -4 -50 2 -62 C10 -46 8 -18 0 -2Z" fill="var(--color-sage)" />
                </g>
              );
            })}
          </g>

          {/* Supply pipe */}
          <g opacity={hl("pump")} className="transition-opacity duration-500">
            <path d="M120 330 L60 330 L60 160 L92 160" fill="none" stroke="var(--color-forest)" strokeWidth="8" strokeLinejoin="round" />
            <path className="hydro-flow" d="M120 330 L60 330 L60 160 L92 160" fill="none" stroke="var(--color-sage)" strokeWidth="3" strokeDasharray="8 10" />
            <circle cx="130" cy="330" r="18" fill="var(--color-botanical)" />
            <path d="M122 330 h16 M130 322 v16" stroke="var(--color-cream)" strokeWidth="2.5" />
          </g>

          {/* Return pipe */}
          <g opacity={hl("return")} className="transition-opacity duration-500">
            <path d="M560 194 L590 194 L590 300 L520 300" fill="none" stroke="var(--color-forest)" strokeWidth="8" strokeLinejoin="round" />
            <path className="hydro-flow" d="M560 194 L590 194 L590 300 L520 300" fill="none" stroke="var(--color-sage)" strokeWidth="3" strokeDasharray="8 10" />
          </g>

          {/* Reservoir */}
          <g opacity={hl("reservoir")} className="transition-opacity duration-500">
            <rect x="150" y="280" width="370" height="110" rx="14" fill="var(--color-cream)" stroke="var(--color-forest)" strokeWidth="2" />
            <rect x="152" y="310" width="366" height="78" rx="12" fill="url(#water)" opacity="0.75" />
            {[200, 260, 330, 400, 460].map((x, i) => (
              <circle key={x} cx={x} cy={340 + (i % 2) * 18} r={4 + (i % 3)} fill="var(--color-sage)" opacity="0.7" />
            ))}
          </g>

          {/* Labels */}
          <g fontFamily="var(--font-dm-sans), sans-serif" fontSize="13" fill="var(--color-botanical)" fontWeight="600">
            <text x="335" y="372" textAnchor="middle" opacity={hl("reservoir")}>Nutrient reservoir</text>
            <text x="20" y="250" opacity={hl("pump")} transform="rotate(-90 32 250)">Supply</text>
            <text x="250" y="88" opacity={hl("channel")}>Growing channel</text>
            <text x="600" y="255" opacity={hl("return")} transform="rotate(90 600 255)">Return</text>
          </g>
        </svg>
        <figcaption className="mt-4 text-sm text-muted">Simplified illustration. Hydroponic systems vary in design.</figcaption>
      </figure>

      <ol className="grid gap-2 lg:col-span-5" aria-label="Parts of a hydroponic system">
        {parts.map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => setActive(p.id)}
              onMouseEnter={() => setActive(p.id)}
              onFocus={() => setActive(p.id)}
              aria-pressed={active === p.id}
              className={cn(
                "flex w-full gap-5 rounded-md p-5 text-left transition-colors",
                active === p.id ? "bg-forest text-ivory" : "hover:bg-white"
              )}
            >
              <span className={cn("font-serif text-lg", active === p.id ? "text-sage" : "text-muted")}>0{i + 1}</span>
              <span>
                <span className={cn("block font-serif text-2xl", active === p.id ? "text-ivory" : "text-forest")}>{p.title}</span>
                <span className={cn("mt-1 block leading-relaxed", active === p.id ? "text-ivory/75" : "text-muted")}>{p.body}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
