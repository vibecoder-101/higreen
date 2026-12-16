"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE, MQ } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface Props {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  /** Small caption, e.g. "Illustrative" for non-farm imagery. */
  label?: string;
  /** Side the photo is uncovered from. */
  from?: "bottom" | "left" | "right";
  /** Tailwind object-position class for the best crop. */
  position?: string;
}

/**
 * Photo with a one-time curtain reveal and a light scroll parallax.
 * The photo layer is 12% taller than its frame, so the parallax moves it
 * without enlarging (and softening) the picture.
 */
export function ImageReveal({ src, alt, className, sizes = "(min-width: 1024px) 50vw, 100vw", label, from = "bottom", position = "object-center" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      const frame = el?.querySelector("[data-frame]");
      const layer = el?.querySelector("[data-layer]");
      if (!el || !frame || !layer) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const clip = { bottom: "inset(100% 0% 0% 0%)", left: "inset(0% 100% 0% 0%)", right: "inset(0% 0% 0% 100%)" }[from];
        gsap.fromTo(frame, { clipPath: clip }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 80%", once: true } });
        gsap.fromTo(layer, { yPercent: -10.7 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } });
      });
      mm.add(MQ.mobile, () => {
        gsap.from(el, { autoAlpha: 0, y: 20, duration: 0.7, ease: EASE, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <div data-frame className="absolute inset-0 overflow-hidden">
        <div data-layer className="absolute inset-x-0 top-0 h-full md:h-[112%]">
          <Image src={src} alt={alt} fill sizes={sizes} quality={88} className={cn("object-cover", position)} />
        </div>
        {label && <span className="absolute bottom-0 left-0 bg-forest px-3 py-1.5 text-xs text-ivory">{label}</span>}
      </div>
    </div>
  );
}
