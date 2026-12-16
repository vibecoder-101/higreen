import type { Metadata } from "next";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { images } from "@/data/images";
import { site } from "@/config/site";
import { wa } from "@/lib/whatsapp";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/shared/Button";
import { ContactForm } from "@/components/forms/ContactForm";
import { WhatsAppIcon, InstagramIcon } from "@/components/shared/BrandIcons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Hi Greens, Brahmana Agraharam, Katheru, Rajahmundry. Call or WhatsApp +91 90599 55499, Monday to Sunday, 7:00 AM – 8:00 PM.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s talk greens." intro="Call, message or visit — our team is here every day of the week." image={images.contactHero} aspect="md:aspect-[2.5/1]" position="object-[50%_60%]">
        <Button href={site.phone.href} variant="light" icon={<Phone className="h-[1em] w-[1em]" strokeWidth={1.6} />}>Call Now</Button>
        <Button href={wa.contact} variant="outline-light" icon={<WhatsAppIcon />}>WhatsApp Us</Button>
      </PageHero>

      <section className="section-y bg-cream">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal stagger={0.08} className="lg:col-span-5">
            <p className="eyebrow mb-5 text-earth">Hi Greens</p>
            <h2 className="h-section text-forest">Get in touch.</h2>
            <dl className="mt-12 divide-y divide-line border-y border-line">
              <div className="grid grid-cols-[2.5rem_1fr] gap-x-3 py-6">
                <Phone className="mt-1 h-5 w-5 text-earth" strokeWidth={1.5} aria-hidden="true" />
                <div><dt className="eyebrow text-muted">Phone</dt><dd className="mt-2"><a href={site.phone.href} className="font-serif text-2xl text-forest hover:underline">{site.phone.display}</a></dd></div>
              </div>
              <div className="grid grid-cols-[2.5rem_1fr] gap-x-3 py-6">
                <WhatsAppIcon className="mt-1 text-xl text-earth" />
                <div><dt className="eyebrow text-muted">WhatsApp</dt><dd className="mt-2"><a href={wa.contact} target="_blank" rel="noopener noreferrer" className="font-serif text-2xl text-forest hover:underline">{site.whatsapp.display}</a></dd></div>
              </div>
              <div className="grid grid-cols-[2.5rem_1fr] gap-x-3 py-6">
                <MapPin className="mt-1 h-5 w-5 text-earth" strokeWidth={1.5} aria-hidden="true" />
                <div><dt className="eyebrow text-muted">Farm address</dt><dd className="mt-2 text-lg text-forest"><address className="not-italic">{site.address.full}.</address></dd></div>
              </div>
              <div className="grid grid-cols-[2.5rem_1fr] gap-x-3 py-6">
                <Clock className="mt-1 h-5 w-5 text-earth" strokeWidth={1.5} aria-hidden="true" />
                <div><dt className="eyebrow text-muted">Business hours</dt><dd className="mt-2 text-lg text-forest">{site.hours.days}, {site.hours.time}</dd></div>
              </div>
              <div className="grid grid-cols-[2.5rem_1fr] gap-x-3 py-6">
                <InstagramIcon className="mt-1 text-xl text-earth" />
                <div><dt className="eyebrow text-muted">Instagram</dt><dd className="mt-2"><a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="text-lg text-forest hover:underline">{site.instagram.handle}</a></dd></div>
              </div>
            </dl>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              <Button href={site.phone.href} icon={<Phone className="h-[1em] w-[1em]" strokeWidth={1.6} />}>Call Now</Button>
              <Button href={wa.contact} icon={<WhatsAppIcon />}>WhatsApp Us</Button>
              <Button href={site.mapUrl} variant="outline" icon={<Navigation className="h-[1em] w-[1em]" strokeWidth={1.6} />}>Get Directions</Button>
              <Button href={site.instagram.url} variant="outline" icon={<InstagramIcon />}>Instagram</Button>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="rounded-md bg-white p-6 sm:p-10">
              <h2 className="font-serif text-3xl text-forest">Send us a message</h2>
              <p className="mb-8 mt-2 text-muted">We&rsquo;ll open WhatsApp with your message ready to send.</p>
              <ContactForm />
            </div>
            {site.mapEmbedUrl ? (
              <div className="mt-5 aspect-[16/10] overflow-hidden rounded-md">
                <iframe src={site.mapEmbedUrl} title="Map showing the Hi Greens farm location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" />
              </div>
            ) : (
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="group mt-5 flex items-center justify-between gap-6 rounded-md bg-forest p-8 text-ivory">
                <span>
                  <span className="eyebrow block text-sage">Visit the farm</span>
                  <span className="mt-3 block font-serif text-2xl leading-snug">Brahmana Agraharam, Katheru, Rajahmundry</span>
                </span>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ivory text-forest transition-transform duration-500 group-hover:rotate-45">
                  <Navigation className="h-5 w-5" strokeWidth={1.6} />
                </span>
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
