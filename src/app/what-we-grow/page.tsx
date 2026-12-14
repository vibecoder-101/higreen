import type { Metadata } from "next";
import { images } from "@/data/images";
import { wa } from "@/lib/whatsapp";
import { PageHero } from "@/components/shared/PageHero";
import { Button } from "@/components/shared/Button";
import { ProductCatalogue } from "@/components/products/ProductCatalogue";
import { Reveal } from "@/components/shared/Reveal";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";

export const metadata: Metadata = {
  title: "What We Grow",
  description: "Hydroponic spinach, green sorrel, bok choy, Italian basil, coriander, lettuce, red amaranthus and purple cabbage from Hi Greens, Rajahmundry. Order on WhatsApp.",
  alternates: { canonical: "/what-we-grow" },
};

export default function WhatWeGrowPage() {
  return (
    <>
      <PageHero eyebrow="What we grow" title="Our produce." intro="Leafy greens, herbs and exotic vegetables, grown hydroponically at our farm in Rajahmundry." image={images.produceHero}>
        <Button href={wa.order} variant="light" icon={<WhatsAppIcon />}>Order on WhatsApp</Button>
      </PageHero>

      <section className="section-y bg-cream">
        <div className="container-x">
          <Reveal className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="h-section max-w-2xl text-forest">Browse the catalogue.</h2>
            <p className="max-w-md text-muted">
              Availability changes with each harvest. Tap <strong className="font-medium text-forest">Order</strong> on any product to ask our team about current availability, quantities and price on WhatsApp.
            </p>
          </Reveal>
          <ProductCatalogue priorityCount={3} />
        </div>
      </section>

      <section className="bg-forest py-16 text-ivory md:py-20">
        <div className="container-x flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-[clamp(1.9rem,3.6vw,3rem)] leading-tight">Ordering for a restaurant or store?</h2>
            <p className="mt-3 max-w-xl text-ivory/70">We welcome bulk and regular supply enquiries from businesses.</p>
          </div>
          <Button href="/business-franchise#b2b" variant="light">B2B Supply Enquiry</Button>
        </div>
      </section>
    </>
  );
}
