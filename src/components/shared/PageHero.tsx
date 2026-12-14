import Image from "next/image";
import type { ReactNode } from "react";

interface Props {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image: { src: string; alt: string };
  children?: ReactNode;
}

/** Full-bleed cinematic hero for internal pages. */
export function PageHero({ eyebrow, title, intro, image, children }: Props) {
  return (
    <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-forest text-ivory md:min-h-[84svh]">
      <div className="slow-zoom absolute inset-0 -z-10">
        <Image src={image.src} alt={image.alt} fill priority sizes="100vw" quality={80} className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/55 to-forest/10" />
      <div className="container-x pb-14 pt-36 md:pb-20">
        <p className="eyebrow rise-in mb-6 text-sage">{eyebrow}</p>
        <h1 className="display rise-in max-w-5xl [animation-delay:120ms]">{title}</h1>
        {intro && <p className="lede rise-in mt-7 max-w-2xl text-ivory/80 [animation-delay:240ms]">{intro}</p>}
        {children && <div className="rise-in mt-9 flex flex-wrap gap-3 [animation-delay:360ms]">{children}</div>}
      </div>
    </section>
  );
}
