import Image from "next/image";
import { images } from "@/data/images";
import { wa } from "@/lib/whatsapp";
import { Button } from "@/components/shared/Button";
import { Reveal } from "@/components/shared/Reveal";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";

export function FinalCta({ title = "Bring Home Freshness." }: { title?: string }) {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden text-ivory">
      <Image src={images.finalCta.src} alt={images.finalCta.alt} fill sizes="100vw" quality={80} className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-forest/60" />
      <Reveal stagger={0.12} className="container-x py-28 text-center">
        <p className="eyebrow mb-6 text-sage">{"From our farm to your kitchen"}</p>
        <h2 className="display mx-auto max-w-4xl">{title}</h2>
        <div className="mt-11 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/what-we-grow" variant="light">Explore Produce</Button>
          <Button href={wa.general} variant="outline-light" icon={<WhatsAppIcon />}>Chat on WhatsApp</Button>
        </div>
      </Reveal>
    </section>
  );
}
