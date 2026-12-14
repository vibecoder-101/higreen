"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { images } from "@/data/images";

const steps = [
  {
    n: "01",
    title: "Grow with Care",
    body: "Our greens grow hydroponically — their roots receive water and nutrients directly, in a carefully managed growing environment.",
    image: images.processGrow,
  },
  {
    n: "02",
    title: "Harvest & Pack",
    body: "When the greens are ready, they are harvested with care and packed hygienically for their journey.",
    image: images.processHarvest,
  },
  {
    n: "03",
    title: "Deliver Fresh",
    body: "Your order is confirmed on WhatsApp, and your greens make their way from our farm to your kitchen.",
    image: images.processDeliver,
  },
];

/**
 * Desktop: pinned split-screen — images stack on the left and crossfade with
 * clip-path as each step scrolls past on the right.
 * Mobile / reduced motion: a simple stacked sequence, no pinning.
 */
export function HowWeGrow() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const pics = q("[data-pic]");
        const stepEls = q("[data-step]");
        gsap.set(pics.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
        stepEls.forEach((step, i) => {
          gsap.fromTo(step, { opacity: 0.25 }, {
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: step, start: "top 70%", end: "top 40%", scrub: true },
          });
          if (i === 0) return;
          gsap.to(pics[i], {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: step, start: "top 85%", end: "top 35%", scrub: 0.6 },
          });
          gsap.fromTo(pics[i].querySelector("img"), { scale: 1.2 }, {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: step, start: "top 85%", end: "top 20%", scrub: 0.6 },
          });
        });
        gsap.fromTo(q("[data-progress-line]"), { scaleY: 0 }, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: q("[data-steps]")[0], start: "top 60%", end: "bottom 60%", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="section-y bg-forest text-ivory">
      <div className="container-x">
        <div className="mb-14 max-w-3xl lg:mb-20">
          <p className="eyebrow mb-5 text-sage">How we grow</p>
          <h2 className="h-section">From seed to kitchen, with care at every step.</h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          {/* Sticky visual (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-28 aspect-[4/5] max-h-[calc(100svh-9rem)] w-full overflow-hidden rounded-[1.75rem]">
              {steps.map((s, i) => (
                <div key={s.n} data-pic className="absolute inset-0 overflow-hidden" style={{ zIndex: i }}>
                  <Image src={s.image.src} alt={s.image.alt} fill sizes="45vw" quality={80} className="object-cover" />
                </div>
              ))}
              <span className="absolute bottom-4 left-4 z-10 rounded-full bg-charcoal/55 px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-ivory">Our approach</span>
            </div>
          </div>

          {/* Steps */}
          <ol data-steps className="relative">
            <span aria-hidden="true" className="absolute bottom-0 left-[1.15rem] top-2 hidden w-px bg-ivory/15 lg:block">
              <span data-progress-line className="absolute inset-0 origin-top bg-sage" />
            </span>
            {steps.map((s) => (
              <li key={s.n} data-step className="relative pb-14 last:pb-0 lg:flex lg:min-h-[78svh] lg:flex-col lg:justify-center lg:pb-0 lg:pl-20">
                <div className="relative mb-7 aspect-[4/3] overflow-hidden rounded-[1.5rem] lg:hidden">
                  <Image src={s.image.src} alt={s.image.alt} fill sizes="100vw" quality={80} className="object-cover" />
                </div>
                <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-sage/50 bg-forest font-serif text-sm text-sage lg:absolute lg:left-0 lg:top-1/2 lg:mb-0 lg:-translate-y-[5.5rem]">
                  {s.n}
                </span>
                <h3 className="font-serif text-[clamp(2rem,3.6vw,3.4rem)] leading-tight">{s.title}</h3>
                <p className="lede mt-5 max-w-md text-ivory/70">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
