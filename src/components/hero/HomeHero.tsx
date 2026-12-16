"use client";

import Image from "next/image";
import { useRef } from "react";
import { images } from "@/data/images";
import { wa } from "@/lib/whatsapp";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/motion";
import { RiseText } from "@/components/shared/RiseText";
import { Button } from "@/components/shared/Button";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        // The photo moves slower than the page. Copy scrolls normally, so it is never faded away.
        gsap.to("[data-hero-photo]", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return (
    <section ref={ref} id="home-hero" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest text-ivory">
      <div data-hero-photo className="absolute inset-0 -z-10">
        <Image src={images.hero.src} alt={images.hero.alt} fill priority sizes="100vw" quality={88} className="settle object-cover object-[70%_40%] md:object-[50%_62%]" />
      </div>
      {/* Legibility: one forest shade behind the copy, one behind the transparent navbar. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-botanical from-25% via-botanical/60 via-60% to-botanical/35 md:bg-gradient-to-r md:from-botanical/95 md:from-10% md:via-botanical/65 md:via-45% md:to-botanical/10 md:to-80%" />

      <div className="absolute inset-x-0 top-0 -z-10 h-44 bg-gradient-to-b from-botanical/80 to-botanical/0" />

      <div className="container-x flex flex-1 flex-col justify-end pb-12 pt-28 md:pb-20">
        <p className="eyebrow rise-in text-cream">Hydroponic farm, Rajahmundry</p>
        <h1 className="mt-4 font-serif text-[clamp(2.9rem,7.4vw,7rem)] leading-[1] tracking-[-0.02em]">
          <span className="block"><RiseText text="Fresh Greens." delay={120} /></span>
          <span className="block"><RiseText text="Grown Better." delay={300} /></span>
        </h1>
        <div className="rise-in mt-7 flex flex-col gap-8 md:mt-9 lg:flex-row lg:items-end lg:justify-between [animation-delay:260ms]">
          <p className="lede max-w-[34rem] text-ivory/90">
            Fresh, pesticide-free hydroponic vegetables grown with care and delivered straight to your door in Rajahmundry.
          </p>
          <div className="grid shrink-0 gap-3 sm:flex">
            <Button href="/what-we-grow" variant="light">Explore Our Produce</Button>
            <Button href={wa.order} variant="primary" className="ring-1 ring-ivory/40" icon={<WhatsAppIcon />}>Order on WhatsApp</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
