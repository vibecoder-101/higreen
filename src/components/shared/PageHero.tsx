"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { FilmLayer } from "./FilmLayer";
import { RiseText } from "./RiseText";

interface Props {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  /** Background photo. Leave out and set `film` to use the business film instead. */
  image?: { src: string; alt: string };
  film?: boolean;
  position?: string;
  children?: ReactNode;
}

/**
 * Inner-page opening: full-screen photo or film with the copy on top.
 * On load the headline rises word by word while the photo settles; on scroll
 * the background moves slower than the page.
 */
export function PageHero({ eyebrow, title, intro, image, film, position, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        gsap.to("[data-media]", { yPercent: 16, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return (
    <section ref={ref} className="relative isolate flex min-h-[86svh] flex-col overflow-hidden bg-forest text-ivory md:min-h-[100svh]">
      {film ? (
        <FilmLayer priority buttonClassName="right-5 top-24 md:right-8 md:top-28" />
      ) : (
        image && (
          <div data-media className="absolute inset-0 -z-10">
            <Image src={image.src} alt={image.alt} fill priority sizes="100vw" quality={88} className={cn("settle object-cover", position)} />
          </div>
        )
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-botanical/95 from-5% via-botanical/50 via-45% to-botanical/0 to-85%" />
      <div className="absolute inset-x-0 top-0 -z-10 h-44 bg-gradient-to-b from-botanical/80 to-botanical/0" />
      <div className="container-x flex flex-1 flex-col justify-end pb-12 pt-32 md:pb-20">
        <p className="eyebrow rise-in text-cream">{eyebrow}</p>
        <h1 className="display mt-4 max-w-[62rem]"><RiseText text={title} delay={120} /></h1>
        <div className="rise-in mt-7 flex flex-col gap-7 [animation-delay:500ms] lg:flex-row lg:items-end lg:justify-between">
          {intro && <p className="lede max-w-[36rem] text-ivory/90">{intro}</p>}
          {children && <div className="flex shrink-0 flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
