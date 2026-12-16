import type { Metadata } from "next";
import { CinematicIntro } from "@/components/intro/CinematicIntro";
import { HomeHero } from "@/components/hero/HomeHero";
import { Pathways } from "@/components/home/Pathways";
import { HiGreensPromise } from "@/components/home/Promise";
import { FarmStory } from "@/components/home/FarmStory";
import { HowWeGrow } from "@/components/storytelling/HowWeGrow";
import { OrderSteps } from "@/components/home/OrderSteps";
import { BusinessCta } from "@/components/business/BusinessCta";
import { InstagramGrid } from "@/components/home/InstagramGrid";
import { FaqPreview } from "@/components/home/FaqPreview";
import { FinalCta } from "@/components/home/FinalCta";
import { ProductCatalogue } from "@/components/products/ProductCatalogue";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";
import { ImageBand } from "@/components/home/ImageBand";
import { getVideoAvailability, hasIntroFilm } from "@/lib/media";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const available = getVideoAvailability();
  return (
    <>
      {hasIntroFilm() && <CinematicIntro />}
      <HomeHero />
      <Pathways />
      <HiGreensPromise />
      <FarmStory />
      <ImageBand />

      <section className="section-y bg-ivory">
        <div className="container-x">
          <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="What we grow" title="Leafy greens, herbs & exotic vegetables." intro="Grown hydroponically at our farm. Tap any product to ask about availability on WhatsApp." />
            <Button href="/what-we-grow" variant="outline" className="self-start md:self-auto">View All Produce</Button>
          </div>
          <ProductCatalogue />
        </div>
      </section>

      <HowWeGrow available={available} />
      <OrderSteps />
      <BusinessCta />
      <InstagramGrid />
      <FaqPreview />
      <FinalCta />
    </>
  );
}
