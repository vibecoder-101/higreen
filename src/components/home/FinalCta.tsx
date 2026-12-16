import { images } from "@/data/images";
import { wa } from "@/lib/whatsapp";
import { Button } from "@/components/shared/Button";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { Reveal } from "@/components/shared/Reveal";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";

export function FinalCta({ title = "Bring Home Freshness." }: { title?: string }) {
  return (
    <section className="grid bg-earth text-ivory md:grid-cols-2">
      <ImageReveal src={images.finalCta.src} alt={images.finalCta.alt} from="left" position="object-[40%_50%]" className="aspect-[4/3] md:aspect-auto md:min-h-[36rem]" />
      <div className="flex items-center px-5 py-16 sm:px-8 md:px-14 lg:px-20">
        <Reveal stagger={0.12}>
          <p className="eyebrow mb-4 text-cream">From our farm to your kitchen</p>
          <h2 className="h-section">{title}</h2>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            <Button href="/what-we-grow" variant="light">Explore Produce</Button>
            <Button href={wa.general} variant="outline-light" icon={<WhatsAppIcon />}>Chat on WhatsApp</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
