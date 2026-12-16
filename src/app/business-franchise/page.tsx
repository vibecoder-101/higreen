import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CalendarDays, Coffee, FileText, FlaskConical, Handshake, Headphones, Hotel, Leaf, Package, Phone, Settings, ShoppingBasket, Sprout, Store, Tag, Users, Utensils, Warehouse } from "lucide-react";
import { images } from "@/data/images";
import { site } from "@/config/site";
import { wa } from "@/lib/whatsapp";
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
  { icon: Store, label: "Retail Stores" },
  { icon: ShoppingBasket, label: "Vegetable Retailers" },
  { icon: Warehouse, label: "Food Businesses" },
];

const b2bPoints = [
  { icon: Package, title: "Bulk produce enquiries", body: "Tell us the produce and volumes your kitchen or store needs." },
  { icon: CalendarDays, title: "Regular supply discussions", body: "Talk to us about recurring supply that fits your operations." },
  { icon: Leaf, title: "Product availability", body: "Our team shares current and upcoming availability directly." },
  { icon: Handshake, title: "Business partnerships", body: "We are open to building long-term relationships with local businesses." },
];

const franchiseSupport = [
  { icon: Settings, title: "Technology setup", body: "Guidance on setting up hydroponic growing systems." },
  { icon: FileText, title: "Standard operating procedures", body: "Documented processes for day-to-day farm operations." },
  { icon: FlaskConical, title: "Nutrient formulas", body: "Access to the nutrient formulas used in our growing approach." },
  { icon: Tag, title: "Brand support", body: "Support in operating under the Hi Greens brand." },
  { icon: Users, title: "Access to farming expertise", body: "Learn from the team growing at our Rajahmundry farm." },
  { icon: Headphones, title: "Ongoing operational guidance", body: "Continued guidance as your farm grows." },
];

const accent = "text-[#9fd66b]";

export default function BusinessFranchisePage() {
  return (
    <>
      {/* Hero — copy left over a forest wash, greenhouse photo clear on the right */}
      <section className="relative isolate flex min-h-[78svh] items-center overflow-hidden bg-forest text-ivory md:min-h-[88svh]">
        <div className="slow-zoom absolute inset-0 -z-10 md:left-[30%]">
          <Image src={images.businessHero.src} alt={images.businessHero.alt} fill priority sizes="(min-width: 768px) 70vw, 100vw" quality={85} className="object-cover object-[60%_45%]" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/75 to-forest/20 md:bg-gradient-to-r md:from-forest md:from-30% md:via-forest/70 md:via-45% md:to-transparent md:to-75%" />
        <div className="container-x w-full pb-14 pt-36 md:pb-20 md:pt-32">
          <p className={`eyebrow rise-in ${accent}`}>Business partnerships</p>
          <h1 className="rise-in mt-6 max-w-[40rem] font-serif text-[clamp(2.8rem,6.4vw,6.4rem)] leading-[1.02] tracking-[-0.02em] [animation-delay:120ms]">
            Let&rsquo;s Grow Something Together.
          </h1>
          <p className="lede rise-in mt-7 max-w-[34rem] text-ivory/90 [animation-delay:240ms]">
            Fresh produce partnerships for local businesses, and franchise opportunities for entrepreneurs interested in hydroponic farming.
          </p>
          <div className="rise-in mt-9 grid gap-3 sm:flex sm:flex-wrap sm:gap-4 [animation-delay:360ms]">
            <Button href="#b2b" variant="light" icon={<Store className="h-4 w-4" />}>B2B Supply</Button>
            <Button href="#franchise" variant="outline-light" icon={<Sprout className="h-4 w-4" />}>Franchise Opportunities</Button>
          </div>
        </div>
      </section>

      {/* A. B2B supply */}
      <section id="b2b" className="section-y scroll-mt-16 bg-cream">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal stagger={0.08}>
                <p className="eyebrow text-leaf">B2B supply</p>
                <h2 className="h-section mt-5 max-w-[34rem] text-forest">Fresh Produce for Businesses That Care About Quality.</h2>
              </Reveal>
              <Reveal stagger={0.05} as="ul" className="mt-10 flex flex-wrap gap-3">
                {audiences.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2.5 rounded-full border border-forest/10 bg-white px-4 py-2.5 text-sm font-medium text-forest shadow-[0_6px_18px_-14px_rgba(7,62,25,0.5)]">
                    <Icon className="h-4 w-4 shrink-0 text-leaf" strokeWidth={1.6} aria-hidden="true" /> {label}
                  </li>
                ))}
              </Reveal>
            </div>
            <ImageReveal src={images.b2bChef.src} alt={images.b2bChef.alt} label="Illustrative" from="right" position="object-[22%_40%]" className="aspect-[4/3] rounded-[1.75rem] shadow-[0_30px_60px_-35px_rgba(7,62,25,0.55)]" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>

          <Reveal stagger={0.08} as="ul" className="mt-16 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-forest/10">
            {b2bPoints.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex flex-col items-center px-6 text-center">
                <Icon className="h-9 w-9 text-leaf" strokeWidth={1.4} aria-hidden="true" />
                <h3 className="mt-5 font-sans text-lg font-bold text-forest">{title}</h3>
                <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted">{body}</p>
              </li>
            ))}
          </Reveal>
          <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Button href="#enquiry-b2b"><span className="inline-flex items-center gap-2 whitespace-nowrap">Enquire About B2B Supply <ArrowRight className="h-4 w-4" /></span></Button>
            <Button href={wa.b2b} variant="outline" icon={<WhatsAppIcon />}>WhatsApp Us</Button>
          </div>
        </div>
      </section>

      {/* B. Franchise */}
      <section id="franchise" className="section-y scroll-mt-16 bg-forest text-ivory">
        <div className="container-x">
          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-20">
            <Reveal stagger={0.08}>
              <p className={`eyebrow ${accent}`}>Franchise opportunities</p>
              <h2 className="h-section mt-5">Build a Greener Business with Hi Greens.</h2>
            </Reveal>
            <Reveal>
              <p className="lede text-ivory/80 lg:pt-10">
                For entrepreneurs interested in hydroponic farming, Hi Greens offers franchise opportunities with support across the areas below. Investment, terms and other details are shared directly by our team on enquiry.
              </p>
            </Reveal>
          </div>
          <ImageReveal src={images.franchise.src} alt={images.franchise.alt} label="Illustrative" position="object-[50%_60%]" className="mt-12 aspect-[16/9] rounded-[1.75rem] sm:aspect-[3/1] lg:aspect-[5/1]" sizes="(min-width: 1440px) 1296px, 100vw" />
          <Reveal stagger={0.08} as="ul" className="mt-12 grid gap-px bg-ivory/12 sm:grid-cols-2 lg:grid-cols-3">
            {franchiseSupport.map(({ icon: Icon, title, body }) => (
              <li key={title} className="bg-forest py-7 sm:px-6 lg:px-8">
                <Icon className={`h-7 w-7 ${accent}`} strokeWidth={1.4} aria-hidden="true" />
                <h3 className="mt-4 font-sans text-lg font-bold">{title}</h3>
                <p className="mt-2 max-w-[18rem] text-sm leading-relaxed text-ivory/70">{body}</p>
              </li>
            ))}
          </Reveal>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button href="#enquiry-franchise" variant="light"><span className="inline-flex items-center gap-2 whitespace-nowrap">Explore Franchise Opportunities <ArrowRight className="h-4 w-4" /></span></Button>
            <Button href={wa.franchise} variant="outline-light" icon={<WhatsAppIcon />}>Ask on WhatsApp</Button>
          </div>
        </div>
      </section>

      {/* C. Enquiry form */}
      <section id="enquiry" className="relative isolate scroll-mt-16 overflow-hidden bg-ivory pb-24 pt-20 md:pb-32 md:pt-28">
        <span id="enquiry-b2b" className="block scroll-mt-24" aria-hidden="true" />
        <span id="enquiry-franchise" className="block scroll-mt-24" aria-hidden="true" />
        <Image src={images.enquiryLettuce.src} alt="" aria-hidden width={510} height={324} className="pointer-events-none absolute bottom-0 left-0 -z-10 hidden w-[14rem] lg:block xl:w-[17rem]" />
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal stagger={0.08}>
              <p className="eyebrow text-leaf">Business enquiry</p>
              <h2 className="h-section mt-5 text-forest">Tell us what you need.</h2>
              <p className="lede mt-6 max-w-md text-muted">Complete the form and we&rsquo;ll open WhatsApp with your enquiry ready to send to our team.</p>
            </Reveal>
            <Reveal className="mt-10">
              <p className="text-sm font-medium text-forest/70">Prefer to talk?</p>
              <a href={site.phone.href} className="mt-2 inline-flex items-center gap-3 font-serif text-3xl text-forest underline-offset-4 hover:underline">
                <Phone className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                {site.phone.display}
              </a>
              <p className="mt-2 text-sm text-muted">{site.hours.days}, {site.hours.time}</p>
            </Reveal>
          </div>
          <div className="rounded-[1.75rem] border border-forest/10 bg-[#eef1e2] p-6 shadow-[0_30px_60px_-40px_rgba(7,62,25,0.45)] sm:p-10 lg:col-span-7">
            <BusinessEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
