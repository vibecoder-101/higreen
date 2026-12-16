"use client";

import { useRef } from "react";
import { Button } from "@/components/shared/Button";
import { FilmLayer } from "@/components/shared/FilmLayer";
import { Reveal } from "@/components/shared/Reveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/motion";

/** Film 2 opens from a framed picture to the full screen as it is scrolled into view. */
export function BusinessCta() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        gsap.fromTo(
          "[data-frame-open]",
          { clipPath: () => `inset(60px ${Math.round(window.innerWidth * 0.13)}px 60px round 10px)` },
          { clipPath: "inset(0px 0px 0px round 0px)", ease: "none", scrollTrigger: { trigger: ref.current, start: "top 85%", end: "top 8%", scrub: 0.5, invalidateOnRefresh: true } }
        );
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return (
    <section ref={ref} className="bg-ivory text-ivory">
      <div data-frame-open className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden bg-forest">
        <FilmLayer buttonClassName="right-5 top-5 md:right-8 md:top-8" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-botanical/95 from-5% via-botanical/55 via-50% to-botanical/0" />
        <div className="container-x grid gap-x-16 gap-y-7 pb-14 pt-40 md:pb-20 lg:grid-cols-12 lg:items-end">
          <Reveal stagger={0.1} className="lg:col-span-7">
            <p className="eyebrow mb-4 text-cream">Business partnerships</p>
            <h2 className="display">Let&rsquo;s Grow Something Together.</h2>
          </Reveal>
          <Reveal stagger={0.1} className="lg:col-span-5">
            <p className="lede text-ivory/90">
              Hi Greens works with restaurants, hotels and retail businesses looking for fresh hydroponic produce. We also offer franchise opportunities for entrepreneurs interested in hydroponic farming.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/business-franchise#b2b" variant="light">B2B Supply Enquiry</Button>
              <Button href="/business-franchise#franchise" variant="outline-light">Franchise Opportunities</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
