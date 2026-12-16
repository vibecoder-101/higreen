import type { Metadata } from "next";
import { faqs } from "@/data/faqs";
import { images } from "@/data/images";
import { site } from "@/config/site";
import { wa } from "@/lib/whatsapp";
import { PageHero } from "@/components/shared/PageHero";
import { Accordion } from "@/components/faq/Accordion";
import { Button } from "@/components/shared/Button";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about Hi Greens hydroponic vegetables, ordering on WhatsApp, delivery, subscriptions, business supply and franchise enquiries.",
  alternates: { canonical: "/faq" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHero eyebrow="FAQ" title="Frequently asked questions." intro="Everything you need to know about our produce, ordering and partnerships." image={images.greensCloseup} aspect="md:aspect-[2.6/1]" />
      <section className="section-y bg-cream">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="rounded-md bg-forest p-8 text-ivory lg:sticky lg:top-32">
              <h2 className="font-serif text-3xl leading-tight">Still have a question?</h2>
              <p className="mt-4 leading-relaxed text-ivory/70">Our team is available {site.hours.days}, {site.hours.time}.</p>
              <div className="mt-8 grid gap-3">
                <Button href={wa.general} variant="light" icon={<WhatsAppIcon />}>Ask on WhatsApp</Button>
                <Button href={site.phone.href} variant="outline-light">Call {site.phone.display}</Button>
              </div>
            </div>
          </aside>
          <div className="lg:col-span-8">
            <Accordion items={faqs} defaultOpen={faqs[0].id} />
          </div>
        </div>
      </section>
    </>
  );
}
