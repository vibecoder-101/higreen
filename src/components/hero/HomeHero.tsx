import Image from "next/image";
import { images } from "@/data/images";
import { wa } from "@/lib/whatsapp";
import { Button } from "@/components/shared/Button";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";

export function HomeHero() {
  return (
    <section id="home-hero" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest text-ivory">
      <div className="slow-zoom absolute inset-0 -z-10">
        <Image src={images.hero.src} alt={images.hero.alt} fill priority sizes="100vw" quality={85} className="object-cover object-[70%_40%] md:object-[50%_30%]" />
      </div>
      {/* Mobile: darken bottom where copy sits. Desktop: forest wash on the left, photo clear on the right (matches supplied mockup). */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/70 to-forest/10 md:bg-gradient-to-r md:from-forest md:from-15% md:via-forest/75 md:via-40% md:to-transparent md:to-70%" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/4 bg-gradient-to-t from-forest/60 to-transparent" />

      <div className="container-x flex flex-1 flex-col justify-end pb-12 pt-32 md:justify-center md:pb-16 md:pt-28">
        <div className="max-w-[52rem]">
          <p className="eyebrow rise-in text-ivory/90">Hydroponic farm · Rajahmundry</p>
          <span aria-hidden="true" className="rise-in mt-3 block h-[3px] w-16 rounded-full bg-[#9fd66b] [animation-delay:80ms]" />
          <h1 className="rise-in mt-7 font-serif text-[clamp(2.9rem,6.6vw,7rem)] leading-[1.02] tracking-[-0.02em] [animation-delay:120ms]">
            <span className="block">Fresh Greens.</span>
            <span className="block italic text-[#9fd66b]">Grown Better.</span>
          </h1>
          <p className="lede rise-in mt-7 max-w-[36rem] text-ivory/90 [animation-delay:260ms]">
            Fresh, pesticide-free hydroponic vegetables grown with care and delivered straight to your door in Rajahmundry.
          </p>
          <div className="rise-in mt-9 grid gap-3 sm:flex sm:flex-wrap sm:gap-5 [animation-delay:400ms]">
            <Button href="/what-we-grow" variant="light">Explore Our Produce</Button>
            <Button href="/about" variant="outline-light">Discover Our Farm</Button>
            <Button href={wa.order} variant="outline-light" icon={<WhatsAppIcon />}>Order on WhatsApp</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
