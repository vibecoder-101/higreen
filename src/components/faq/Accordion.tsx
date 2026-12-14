"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import type { Faq } from "@/data/faqs";
import { cn } from "@/lib/utils";

interface Props {
  items: Faq[];
  tone?: "dark" | "light";
  defaultOpen?: string;
}

/** Accessible accordion (WAI-ARIA disclosure pattern). */
export function Accordion({ items, tone = "dark", defaultOpen }: Props) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  const reduce = useReducedMotion();
  const uid = useId();
  const light = tone === "light";

  return (
    <div className={cn("border-t", light ? "border-ivory/15" : "border-line")}>
      {items.map((item) => {
        const isOpen = open === item.id;
        const btnId = `${uid}-${item.id}-btn`;
        const panelId = `${uid}-${item.id}-panel`;
        return (
          <div key={item.id} id={`faq-${item.id}`} className={cn("scroll-mt-28 border-b", light ? "border-ivory/15" : "border-line")}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.id)}
                className={cn("flex w-full items-center justify-between gap-6 py-6 text-left font-serif text-[1.3rem] leading-snug transition-colors sm:text-2xl", light ? "text-ivory" : "text-forest hover:text-botanical")}
              >
                {item.question}
                <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color] duration-500", light ? "border-ivory/30" : "border-forest/20", isOpen && (light ? "rotate-45 bg-ivory text-forest" : "rotate-45 bg-forest text-ivory"))}>
                  <Plus className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className={cn("max-w-3xl pb-7 pr-14 leading-relaxed", light ? "text-ivory/70" : "text-muted")}>{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
