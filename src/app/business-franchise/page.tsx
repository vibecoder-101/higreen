import type { Metadata } from "next";
import { BookOpen, Coffee, FlaskConical, Headphones, Hotel, Megaphone, Settings2, ShoppingBasket, Store, Users, Utensils, Warehouse } from "lucide-react";
import { images } from "@/data/images";
import { site } from "@/config/site";
import { wa } from "@/lib/whatsapp";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { Button } from "@/components/shared/Button";
import { BusinessEnquiryForm } from "@/components/forms/BusinessEnquiryForm";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";

export const metadata: Metadata = {
  title: "Business & Franchise",
  description: "Fresh hydroponic produce for restaurants, hotels, cafés and retailers in Rajahmundry, plus hydroponic farm franchise opportunities with Hi Greens.",
  alternates: { canonical: "/business-franchise" },
};

const audiences = [
  { icon: Utensils, label: "Restaurants" },
  { icon: Hotel, label: "Hotels" },
  { icon: Coffee, label: "Cafés" },
  { icon: Store, label: "Retail stores" },
  { icon: ShoppingBasket, label: "Vegetable retailers" },
  { icon: Warehouse, label: "Food businesses" },
];

const b2bPoints = [
  ["Bulk produce enquiries", "Tell us the produce and volumes your kitchen or store needs."],
  ["Regular supply discussions", "Talk to us about recurring supply that fits your operations."],
  ["Product availability", "Our team shares current and upcoming availability directly."],
  ["Business partnerships", "We are open to building long-term relationships with local businesses."],
  ["Direct communication", "Speak directly with the Hi Greens team — no intermediaries."],
];

const franchiseSupport = [
  { icon: Settings2, title: "Technology setup", body: "Guidance on setting up hydroponic growing systems." },
  { icon: BookOpen, title: "Standard operating procedures", body: "Documented processes for day-to-day farm operations." },
  { icon: FlaskConical, title: "Nutrient formulas", body: "Access to the nutrient formulas used in our growing approach." },
  { icon: Megaphone, title: "Brand support", body: "Support in operating under the Hi Greens brand." },
  { icon: Users, title: "Access to farming expertise", body: "Learn from the team growing at our Rajahmundry farm." },
  { icon: Headphones, title: "Ongoing operational guidance", body: "Continued guidance as your farm grows." },
];

export default function BusinessFranchisePage() {
  return (
    <>
      <PageHero eyebrow="Business & Franchise" title="Let's grow something together." intro="Fresh produce partnerships for local businesses, and franchise opportunities for entrepreneurs interested in hydroponic farming." image={images.businessHero}>
        <Button href="#b2b" variant="light">B2B Supply</Button>
        <Button href="#franchise" variant="outline-light">Franchise Opportunities</Button>
      </PageHero>

      {/* A. B2B */}
      <section id="b2b" className="section-y scroll-mt-16 bg-cream">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-6">
              <SectionHeading eyebrow="B2B supply" title="Fresh Produce for Businesses That Care About Quality." />
              <Reveal stagger={0.05} as="ul" className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {audiences.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 text-sm font-medium text-forest">
                    <Icon className="h-5 w-5 shrink-0 text-leaf" strokeWidth={1.5} aria-hidden="true" /> {label}
                  </li>
                ))}
              </Reveal>
            </div>
            <div className="lg:col-span-6">
              <Reveal stagger={0.08} as="ul" className="border-t border-line">
                {b2bPoints.map(([t, b]) => (
                  <li key={t} className="border-b border-line py-6">
                    <h3 className="font-serif text-2xl text-forest">{t}</h3>
                    <p className="mt-2 text-muted">{b}</p>
                  </li>
                ))}
              </Reveal>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button href="#enquiry-b2b">Enquire About B2B Supply</Button>
                <Button href={wa.b2b} variant="outline" icon={<WhatsAppIcon />}>WhatsApp Us</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Franchise */}
      <section id="franchise" className="section-y scroll-mt-16 bg-forest text-ivory">
        <div className="container-x">
          <div className="grid items-end gap-12 lg:grid-cols-2 lg:gap-20">
            <SectionHeading eyebrow="Franchise opportunities" title="Build a Greener Business with Hi Greens." tone="light" />
            <Reveal>
              <p className="lede text-ivory/75">
                For entrepreneurs interested in hydroponic farming, Hi Greens offers franchise opportunities with support across the areas below. Investment, terms and other details are shared directly by our team on enquiry.
              </p>
            </Reveal>
          </div>
          <ImageReveal src={images.franchise.src} alt={images.franchise.alt} label="Illustrative" className="mt-14 aspect-[16/10] rounded-[1.75rem] md:aspect-[21/9]" sizes="100vw" />
          <Reveal stagger={0.08} as="ul" className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
            {franchiseSupport.map(({ icon: Icon, title, body }) => (
              <li key={title} className="bg-forest p-8">
                <Icon className="h-7 w-7 text-sage" strokeWidth={1.3} aria-hidden="true" />
                <h3 className="mt-6 font-serif text-2xl">{title}</h3>
                <p className="mt-2 leading-relaxed text-ivory/65">{body}</p>
              </li>
            ))}
          </Reveal>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Button href="#enquiry-franchise" variant="light">Explore Franchise Opportunities</Button>
            <Button href={wa.franchise} variant="outline-light" icon={<WhatsAppIcon />}>Ask on WhatsApp</Button>
          </div>
        </div>
      </section>

      {/* C. Enquiry form */}
      <section id="enquiry" className="section-y scroll-mt-16 bg-ivory">
        <span id="enquiry-b2b" className="block scroll-mt-24" aria-hidden="true" />
        <span id="enquiry-franchise" className="block scroll-mt-24" aria-hidden="true" />
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Business enquiry" title="Tell us what you need." intro="Complete the form and we'll open WhatsApp with your enquiry ready to send to our team." />
            <Reveal className="mt-10 space-y-2 text-muted">
              <p>Prefer to talk?</p>
              <p><a href={site.phone.href} className="font-serif text-3xl text-forest underline-offset-4 hover:underline">{site.phone.display}</a></p>
              <p className="text-sm">{site.hours.days}, {site.hours.time}</p>
            </Reveal>
          </div>
          <div className="rounded-[1.75rem] bg-cream p-6 sm:p-10 lg:col-span-7">
            <BusinessEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
