import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { images } from "@/data/images";
import { wa } from "@/lib/whatsapp";
import { Button } from "@/components/shared/Button";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";

export function HomeHero() {
  return (
    <section id="home-hero" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-forest text-ivory">
      <div className="slow-zoom absolute inset-0 -z-10">
        <Image src={images.heroGreenhouse.src} alt={images.heroGreenhouse.alt} fill priority sizes="100vw" quality={80} className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/50 to-forest/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/60 to-transparent" />

      <div className="container-x pb-16 pt-36 md:pb-24">
        <p className="eyebrow rise-in mb-6 text-sage">Hydroponic farm · Rajahmundry</p>
        <h1 className="display rise-in max-w-5xl [animation-delay:120ms]">
          Fresh Greens.
          <br />
          <span className="italic text-sage">Grown Better.</span>
        </h1>
        <p className="lede rise-in mt-8 max-w-xl text-ivory/80 [animation-delay:260ms]">
          Fresh, pesticide-free hydroponic vegetables grown with care and delivered straight to your door in Rajahmundry.
        </p>
        <div className="rise-in mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap [animation-delay:400ms]">
          <Button href="/what-we-grow" variant="light">Explore Our Produce</Button>
          <Button href="/about" variant="outline-light">Discover Our Farm</Button>
          <Button href={wa.order} variant="outline-light" icon={<WhatsAppIcon />}>Order on WhatsApp</Button>
        </div>
      </div>

      <a href="#pathways" aria-label="Scroll to content" className="absolute bottom-8 right-8 hidden h-14 w-14 items-center justify-center rounded-full border border-ivory/30 text-ivory/80 transition-colors hover:bg-ivory hover:text-forest lg:flex">
        <ArrowDown className="h-5 w-5" strokeWidth={1.5} />
      </a>
    </section>
  );
}
