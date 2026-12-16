"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { images } from "@/data/images";

/** Full-bleed photographic interlude with a slow scroll-linked zoom. */
export function ImageBand() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(ref.current!.querySelector("[data-img]"), { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.from(ref.current!.querySelectorAll("[data-line]"), { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ref.current, start: "top 65%", once: true } });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return (
    <section ref={ref} className="relative isolate flex min-h-[70svh] items-center overflow-hidden text-ivory md:min-h-[64svh]">
      <div data-img className="absolute inset-0 -z-10">
        <Image src={images.seedlingCloseup.src} alt={images.seedlingCloseup.alt} fill sizes="100vw" quality={85} className="object-cover object-[70%_50%]" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/85 via-forest/40 to-transparent" />
      <div className="container-x">
        <p className="eyebrow mb-6 text-sage">A better way to grow</p>
        <h2 className="font-serif text-[clamp(2.6rem,7vw,6.5rem)] leading-[0.98]">
          <span className="block overflow-hidden"><span data-line className="block">Freshness</span></span>
          <span className="block overflow-hidden"><span data-line className="block">starts at</span></span>
          <span className="block overflow-hidden"><span data-line className="block italic text-sage">the farm.</span></span>
        </h2>
      </div>
    </section>
  );
}
