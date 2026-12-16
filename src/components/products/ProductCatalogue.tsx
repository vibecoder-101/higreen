"use client";

import { useRef, useState } from "react";
import { categories, products, type Category } from "@/data/products";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";

type Filter = (typeof categories)[number];

/** First appearance: GSAP reveals each row once. Filter changes: a short CSS fade. */
export function ProductCatalogue({ priorityCount = 0 }: { priorityCount?: number }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [filtered, setFiltered] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const visible = filter === "All" ? products : products.filter((p) => p.category === (filter as Category));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);
        gsap.set(cards, { autoAlpha: 0, y: 40 });
        ScrollTrigger.batch(cards, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, ease: EASE, stagger: 0.1, clearProps: "transform" }),
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const choose = (c: Filter) => {
    if (c === filter) return;
    setFiltered(true);
    setFilter(c);
  };

  return (
    <div ref={root}>
      <div role="group" aria-label="Filter produce by category" className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {categories.map((c) => {
          const active = c === filter;
          const count = c === "All" ? products.length : products.filter((p) => p.category === c).length;
          return (
            <button
              key={c}
              type="button"
              onClick={() => choose(c)}
              aria-pressed={active}
              className={cn(
                "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors duration-300",
                active ? "border-forest bg-forest text-ivory" : "border-forest/25 text-forest hover:border-forest"
              )}
            >
              {c}
              <span className={cn("text-xs", active ? "text-sage" : "text-muted")}>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">{`Showing ${visible.length} ${visible.length === 1 ? "product" : "products"}`}</p>
      <ul key={filter} className="grid grid-cols-1 gap-x-5 gap-y-10 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
        {visible.map((p, i) => (
          <li key={p.id} data-card={filtered ? undefined : ""} className={filtered ? "filter-in" : undefined} style={filtered ? { animationDelay: `${i * 50}ms` } : undefined}>
            <ProductCard product={p} priority={i < priorityCount} />
          </li>
        ))}
      </ul>
    </div>
  );
}
