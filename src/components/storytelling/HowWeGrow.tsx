"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/motion";
import { images } from "@/data/images";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

const steps = [
  { title: "Grow with Care", body: "Our greens grow hydroponically — their roots receive water and nutrients directly, in a carefully managed growing environment.", image: images.channels },
  { title: "Harvest & Pack", body: "When the greens are ready, they are harvested with care and packed hygienically for their journey.", image: images.harvesting },
  { title: "Deliver Fresh", body: "Your order is confirmed on WhatsApp, and your greens make their way from our farm to your kitchen.", image: images.packing },
];

/**
 * Three steps joined by one line that grows with the scroll, marking each step
 * as it is reached. Nothing is pinned: the page always scrolls normally.
 */
export function HowWeGrow() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const list = root.current?.querySelector("[data-steps]");
        if (!list) return;
        gsap.fromTo("[data-stem]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: 0.5 } });
        gsap.utils.toArray<HTMLElement>("[data-node]", root.current).forEach((node) => {
          gsap.fromTo(node, { backgroundColor: "#073e19", color: "#a9b58a" }, { backgroundColor: "#f4f2dd", color: "#073e19", duration: 0.5, scrollTrigger: { trigger: node, start: "top 60%", once: true } });
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="bg-forest text-ivory">
      <ImageReveal src={images.seedlingCloseup.src} alt={images.seedlingCloseup.alt} sizes="100vw" position="object-[60%_50%]" className="aspect-[16/10] w-full md:aspect-[3.6/1]" />
      <div className="container-x section-y">
        <Reveal stagger={0.1}>
          <p className="eyebrow mb-4 text-sage">How we grow</p>
          <h2 className="h-section max-w-3xl">From seed to kitchen, with care at every step.</h2>
        </Reveal>

        <div data-steps className="relative mt-14 md:mt-20">
          <span aria-hidden="true" className="absolute bottom-0 left-[1.45rem] top-0 hidden w-px bg-ivory/20 md:block" />
          <span data-stem aria-hidden="true" className="absolute bottom-0 left-[1.45rem] top-0 hidden w-px origin-top bg-cream md:block" />
          <ol className="grid gap-14 md:gap-24">
            {steps.map((s, i) => (
              <li key={s.title} className="relative grid items-center gap-x-12 gap-y-6 md:grid-cols-12 md:pl-20 lg:gap-x-16">
                <span data-node className="hidden h-12 w-12 items-center justify-center rounded-full border border-cream bg-cream font-serif text-lg text-forest md:absolute md:left-0 md:top-0 md:flex">{i + 1}</span>
                <ImageReveal src={s.image.src} alt={s.image.alt} from={i % 2 ? "right" : "left"} sizes="(min-width: 768px) 60vw, 100vw" className={cn("aspect-[16/10] rounded-md md:col-span-8 md:aspect-[5/2]", i % 2 === 1 && "md:order-2")} />
                <Reveal stagger={0.12} className="md:col-span-4">
                  <p className="mb-2 text-sm text-sage md:hidden">Step {i + 1}</p>
                  <h3 className="font-serif text-[clamp(1.9rem,2.8vw,2.75rem)] leading-tight">{s.title}</h3>
                  <p className="mt-4 leading-relaxed text-ivory/85">{s.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
