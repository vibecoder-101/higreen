import Image from "next/image";
import { Droplets, Leaf, MapPin } from "lucide-react";
import { images } from "@/data/images";
import { wa } from "@/lib/whatsapp";
import { Button } from "@/components/shared/Button";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";

const facts = [
  { icon: Leaf, text: "Pesticide-free growing" },
  { icon: Droplets, text: "Hydroponically grown" },
  { icon: MapPin, text: "Rajahmundry, Andhra Pradesh" },
];

export function HomeHero() {
  return (
    <section id="home-hero" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest text-ivory">
      <div className="slow-zoom absolute inset-0 -z-10">
        <Image src={images.hero.src} alt={images.hero.alt} fill priority sizes="100vw" quality={80} className="object-cover object-[60%_50%]" />
      </div>
      {/* Overlay only where text sits: left on desktop, bottom on mobile */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/55 to-forest/0 md:bg-gradient-to-r md:from-forest/90 md:via-forest/45 md:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-forest/80 to-transparent" />

      <div className="container-x flex flex-1 flex-col justify-end pb-10 pt-32 md:justify-center md:pb-16 md:pt-28">
        <div className="max-w-[46rem]">
          <p className="eyebrow rise-in mb-6 text-sage">Hydroponic farm · Rajahmundry</p>
          <h1 className="rise-in font-serif text-[clamp(3.1rem,9vw,8.25rem)] leading-[0.92] tracking-[-0.02em] [animation-delay:120ms]">
            Fresh Greens.
            <br />
            <span className="italic text-sage">Grown Better.</span>
          </h1>
          <p className="lede rise-in mt-7 max-w-[34rem] text-ivory/85 [animation-delay:260ms]">
            Fresh, pesticide-free hydroponic vegetables grown with care and delivered straight to your door in Rajahmundry.
          </p>
          <div className="rise-in mt-9 grid gap-3 sm:flex sm:flex-wrap [animation-delay:400ms]">
            <Button href="/what-we-grow" variant="light">Explore Our Produce</Button>
            <Button href="/about" variant="outline-light">Discover Our Farm</Button>
            <Button href={wa.order} variant="outline-light" icon={<WhatsAppIcon />}>Order on WhatsApp</Button>
          </div>
        </div>
      </div>

      <div className="rise-in hidden border-t border-ivory/15 bg-forest/40 backdrop-blur-sm [animation-delay:600ms] sm:block">
        <ul className="container-x grid grid-cols-1 divide-y divide-ivory/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {facts.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 py-4 text-sm text-ivory/85 sm:justify-center sm:py-5 first:sm:justify-start last:sm:justify-end">
              <Icon className="h-4 w-4 shrink-0 text-sage" strokeWidth={1.6} aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
