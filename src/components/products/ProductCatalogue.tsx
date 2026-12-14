"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { categories, products, type Category } from "@/data/products";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";

type Filter = (typeof categories)[number];

export function ProductCatalogue({ priorityCount = 0 }: { priorityCount?: number }) {
  const [filter, setFilter] = useState<Filter>("All");
  const reduce = useReducedMotion();
  const visible = filter === "All" ? products : products.filter((p) => p.category === (filter as Category));

  return (
    <div>
      <LayoutGroup>
        <div role="group" aria-label="Filter produce by category" className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {categories.map((c) => {
            const active = c === filter;
            const count = c === "All" ? products.length : products.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={active}
                className={cn(
                  "relative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors",
                  active ? "border-forest text-ivory" : "border-forest/20 text-forest hover:border-forest/60"
                )}
              >
                {active && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                <span className="relative">{c}</span>
                <span className={cn("relative text-xs", active ? "text-sage" : "text-muted")}>{count}</span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>
      <p className="sr-only" aria-live="polite">{`Showing ${visible.length} ${visible.length === 1 ? "product" : "products"}`}</p>
      <motion.ul layout={!reduce} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p, i) => (
            <motion.li
              key={p.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard product={p} priority={i < priorityCount} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
