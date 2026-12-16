"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image: { src: string; alt: string };
  /** Desktop aspect ratio of the photo band. Matched to each photo so it is never over-enlarged. */
  aspect?: string;
  position?: string;
  children?: ReactNode;
}

/**
 * Inner-page opening: copy on solid forest green, then the photo on its own,
 * unobstructed. On desktop the photo opens from the page margins to the full
 * width of the screen as you scroll.
 */
export function PageHero({ eyebrow, title, intro, image, aspect = "md:aspect-[21/9]", position, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const band = ref.current?.querySelector("[data-band]");
      if (!band) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        gsap.fromTo(
          band,
          { clipPath: () => `inset(0px ${Math.round(window.innerWidth * 0.05)}px round 6px)` },
          { clipPath: "inset(0px 0px round 0px)", ease: "none", scrollTrigger: { trigger: band, start: "top 88%", end: "top 18%", scrub: 0.5, invalidateOnRefresh: true } }
        );
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return (
    <section ref={ref} className="overflow-hidden bg-forest text-ivory">
      <div className="container-x pb-10 pt-32 md:pb-14 md:pt-40">
        <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow rise-in mb-4 text-sage">{eyebrow}</p>
            <h1 className="display rise-in [animation-delay:100ms]">{title}</h1>
          </div>
          <div className="rise-in lg:col-span-4 [animation-delay:220ms]">
            {intro && <p className="lede text-ivory/85">{intro}</p>}
            {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
          </div>
        </div>
      </div>
      <div data-band className={cn("relative aspect-[4/3] w-full", aspect)}>
        <Image src={image.src} alt={image.alt} fill priority sizes="100vw" quality={88} className={cn("object-cover", position)} />
      </div>
    </section>
  );
}
