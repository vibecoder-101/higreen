"use client";

import { useRef, type ReactNode, type ElementType } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface Props {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Animate direct children one after another. */
  stagger?: number;
  y?: number;
  delay?: number;
}

/** Scroll-triggered fade-up. Content is fully visible without JS or with reduced motion. */
export function Reveal({ children, as: Tag = "div", className, stagger = 0, y = 36, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = stagger ? Array.from(el.children) : el;
        gsap.from(targets, {
          opacity: 0,
          y,
          duration: 1.1,
          delay,
          ease: "power3.out",
          stagger: stagger || 0,
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
