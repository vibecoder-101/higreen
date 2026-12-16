import type { Metadata } from "next";
import { CalendarClock, MessageCircle, PackageCheck, Phone, ShoppingBasket, Sprout, Truck } from "lucide-react";
import { images } from "@/data/images";
import { site } from "@/config/site";
import { wa } from "@/lib/whatsapp";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/shared/Button";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";

export const metadata: Metadata = {
  title: "How To Order",
  description: "Order fresh hydroponic vegetables from Hi Greens on WhatsApp. Choose your produce, send your order and our team confirms availability, price and delivery.",
  alternates: { canonical: "/how-to-order" },
};

const steps = [
  { icon: Sprout, title: "Explore our produce.", body: "Browse leafy greens, herbs and exotic vegetables on our produce page." },
  { icon: ShoppingBasket, title: "Choose the vegetables you need.", body: "Note the produce and approximate quantities you would like." },
  { icon: MessageCircle, title: "Send your order through WhatsApp.", body: "Message us on +91 90599 55499 — or tap any Order button for a prefilled message." },
  { icon: PackageCheck, title: "We confirm the details.", body: "Our team confirms availability, quantity, price and delivery details with you." },
  { icon: Truck, title: "Receive your fresh produce.", body: "Your greens are harvested and packed with care for you." },
];

export default function HowToOrderPage() {
  return (
    <>
      <PageHero eyebrow="How to order" title="Fresh greens, one message away." intro="No app, no checkout. Just a direct conversation with our team on WhatsApp." image={images.orderHero} aspect="md:aspect-[2.6/1]">
        <Button href={wa.order} variant="light" icon={<WhatsAppIcon />}>Order on WhatsApp</Button>
        <Button href={site.phone.href} variant="outline-light" icon={<Phone className="h-[1em] w-[1em]" strokeWidth={1.6} />}>{site.phone.display}</Button>
      </PageHero>

      <section className="section-y bg-cream">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading eyebrow="Five simple steps" title="Your order, start to finish." />
              <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Button href="/what-we-grow">Explore Produce</Button>
                <Button href={wa.order} variant="outline" icon={<WhatsAppIcon />}>WhatsApp Us</Button>
              </div>
            </div>
          </div>
          <Reveal stagger={0.1} as="ol" className="relative lg:col-span-8">
            {steps.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="relative flex gap-6 pb-12 last:pb-0 sm:gap-8">
                {i < steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-7 top-16 w-px bg-forest/15" />}
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest text-ivory">
                  <Icon className="h-6 w-6" strokeWidth={1.4} aria-hidden="true" />
                </span>
                <div className="pt-2">
                  <p className="eyebrow text-muted">Step {i + 1}</p>
                  <h3 className="mt-2 font-serif text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight text-forest">{title}</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted">{body}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Subscription + delivery */}
      <section className="section-y bg-ivory">
        <div className="container-x grid gap-5 lg:grid-cols-2">
          <Reveal className="flex flex-col rounded-md bg-forest p-8 text-ivory sm:p-12">
            <CalendarClock className="h-9 w-9 text-sage" strokeWidth={1.3} aria-hidden="true" />
            <h2 className="mt-8 font-serif text-[clamp(2rem,3.4vw,3rem)] leading-tight">One-time orders &amp; subscriptions.</h2>
            <p className="mt-5 flex-1 leading-relaxed text-ivory/75">
              Place a one-time order whenever you need fresh greens. If you would like regular deliveries, ask us about daily or weekly subscription options — our team will confirm what is currently available.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={wa.subscription} variant="light" icon={<WhatsAppIcon />}>Enquire About Subscriptions</Button>
            </div>
          </Reveal>
          <Reveal className="flex flex-col rounded-md bg-white p-8 sm:p-12">
            <Truck className="h-9 w-9 text-earth" strokeWidth={1.3} aria-hidden="true" />
            <h2 className="mt-8 font-serif text-[clamp(2rem,3.4vw,3rem)] leading-tight text-forest">Delivery information.</h2>
            <p className="mt-5 leading-relaxed text-muted">
              Delivery areas, timings and any delivery charges are confirmed with you when you place your order. Please contact our team on WhatsApp to confirm the latest details.
            </p>
            <dl className="mt-8 grid flex-1 gap-4 border-t border-line pt-8 text-[0.95rem] sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-muted">Order hours</dt>
                <dd className="mt-2 text-forest">{site.hours.days}<br />{site.hours.time}</dd>
              </div>
              <div>
                <dt className="eyebrow text-muted">Order line</dt>
                <dd className="mt-2"><a className="text-forest underline-offset-4 hover:underline" href={site.phone.href}>{site.phone.display}</a></dd>
              </div>
            </dl>
            <div className="mt-9">
              <Button href={wa.general} variant="outline" icon={<WhatsAppIcon />}>Ask About Delivery</Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
