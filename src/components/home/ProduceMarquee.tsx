"use client";

import Image from "next/image";
import { useRef } from "react";
import { products } from "@/data/products";
import { gsap, useGSAP } from "@/lib/gsap";

/** Produce names travelling sideways with the scroll. Decorative: the same products are listed below. */
export function ProduceMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo("[data-row]", { xPercent: 0 }, { xPercent: -42, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.8 } });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden bg-earth py-7 text-cream md:py-10">
      <div data-row className="flex w-max items-center gap-8 pl-5 md:gap-12">
        {products.map((p) => (
          <span key={p.id} className="flex items-center gap-8 whitespace-nowrap font-serif text-[clamp(2.4rem,6vw,5.5rem)] leading-none md:gap-12">
            {p.name}
            <span className="relative h-[1.1em] w-[1.1em] shrink-0 overflow-hidden rounded-full"><Image src={p.image} alt="" fill sizes="110px" quality={75} className="object-cover" /></span>
          </span>
        ))}
      </div>
    </div>
  );
}
