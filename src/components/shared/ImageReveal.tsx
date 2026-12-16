"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface Props {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Small caption chip, e.g. "Illustrative" for non-farm imagery. */
  label?: string;
  /** Clip direction of the reveal. */
  from?: "bottom" | "left" | "right";
  parallax?: boolean;
  /** Tailwind object-position class for the best crop, e.g. "object-[30%_50%]". */
  position?: string;
}

/** Image with a clip-path reveal and gentle scroll parallax. */
export function ImageReveal({ src, alt, className, sizes = "(min-width: 1024px) 50vw, 100vw", priority, label, from = "bottom", parallax = true, position = "object-center" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const img = el.querySelector("img");
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const clip = { bottom: "inset(100% 0% 0% 0%)", left: "inset(0% 100% 0% 0%)", right: "inset(0% 0% 0% 100%)" }[from];
        gsap.fromTo(el, { clipPath: clip }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        if (img) {
          gsap.fromTo(img, { scale: 1.22 }, { scale: 1.1, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
          if (parallax) {
            gsap.fromTo(img, { yPercent: -3 }, { yPercent: 3, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
          }
        }
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-sage/40", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={80} className={cn("object-cover", position)} />
      {label && (
        <span className="absolute bottom-3 left-3 rounded-full bg-charcoal/55 px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-ivory backdrop-blur-sm">
          {label}
        </span>
      )}
    </div>
  );
}
