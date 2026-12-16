"use client";

import { useRef, type ReactNode, type ElementType } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { EASE, MQ } from "@/lib/motion";

interface Props {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Animate direct children one after another (seconds between each). */
  stagger?: number;
}

/**
 * The single text/list reveal used across the site. Plays once.
 * Desktop: headings rise line by line from a mask, everything else slides up and line icons draw themselves.
 * Phones: a short fade and slide. Without JS or with reduced motion, content
 * is simply visible.
 */
export function Reveal({ children, as: Tag = "div", className, stagger = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const targets = (stagger ? Array.from(el.children) : [el]) as HTMLElement[];
      const mm = gsap.matchMedia();

      mm.add(MQ.mobile, () => {
        gsap.from(targets, { autoAlpha: 0, y: 20, duration: 0.7, ease: EASE, stagger: Math.min(stagger, 0.08), scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });

      mm.add(MQ.desktop, () => {
        const splits: SplitText[] = [];
        gsap.set(targets, { autoAlpha: 0 });
        const st = ScrollTrigger.create({
          trigger: el,
          start: "top 82%",
          once: true,
          onEnter: () => {
            const tl = gsap.timeline();
            targets.forEach((t, i) => {
              const at = i * stagger;
              if (/^H[12]$/.test(t.tagName)) {
                const split = new SplitText(t, { type: "lines", mask: "lines", linesClass: "split-line" });
                splits.push(split);
                tl.set(t, { autoAlpha: 1 }, at).from(split.lines, { yPercent: 115, duration: 1.15, ease: "expo.out", stagger: 0.11, onComplete: () => split.revert() }, at);
              } else {
                const strokes = Array.from(t.querySelectorAll<SVGGeometryElement>("svg.lucide :is(path,line,circle,rect,polyline,ellipse)"));
                if (strokes.length) {
                  strokes.forEach((p) => p.setAttribute("pathLength", "1"));
                  tl.fromTo(strokes, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut", stagger: 0.08, clearProps: "strokeDasharray,strokeDashoffset" }, at + 0.15);
                }
                tl.fromTo(t, { autoAlpha: 0, y: 44 }, { autoAlpha: 1, y: 0, duration: 1, ease: EASE, clearProps: "transform" }, at);
              }
            });
          },
        });
        return () => {
          st.kill();
          splits.forEach((s) => s.revert());
          gsap.set(targets, { clearProps: "all" });
        };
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
