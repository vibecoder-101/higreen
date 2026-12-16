import type { Metadata } from "next";
import { Eye, HeartHandshake, MapPin, Target } from "lucide-react";
import { images } from "@/data/images";
import { PageHero } from "@/components/shared/PageHero";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "About Us",
  description: "Hi Greens is a hydroponic farm in Rajahmundry, Andhra Pradesh, growing fresh, pesticide-free greens for local homes and businesses.",
  alternates: { canonical: "/about" },
};

const pillars = [
  { icon: Target, title: "Our mission", body: "To grow fresh, pesticide-free greens with care, and make them easy for our community to access." },
  { icon: Eye, title: "Our vision", body: "A future where more of the produce on local tables is grown nearby, thoughtfully and responsibly." },
  { icon: HeartHandshake, title: "Our commitment", body: "Honest communication, careful handling and a personal, direct line to our team for every order." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Hi Greens" title="Rooted in Rajahmundry. Growing for the Future." intro="A hydroponic farm in Katheru, growing fresh greens for the people and kitchens around us." image={images.farmWide} />

      {/* Our story */}
      <section className="section-y bg-cream">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal stagger={0.1} className="lg:col-span-5">
            <p className="eyebrow mb-5 text-leaf">Our story</p>
            <h2 className="h-section text-forest">Freshness, grown closer to home.</h2>
          </Reveal>
          <Reveal stagger={0.12} className="space-y-6 text-lg leading-relaxed text-charcoal/85 lg:col-span-7">
            <p>
              Hi Greens is a hydroponic farm based at Brahmana Agraharam, Katheru, in Rajahmundry. We grow leafy greens, herbs and exotic vegetables in a controlled growing environment — and supply them directly to households, restaurants, hotels and retailers.
            </p>
            <p>
              We started Hi Greens because we believe the way food is grown matters. Hydroponic growing lets us look after every stage closely: the water, the nutrients and the environment our plants grow in. It also lets us grow without pesticides.
            </p>
            <p>
              Ordering from us is personal. There&rsquo;s no app or checkout — just a direct conversation with our team on WhatsApp.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission / vision / commitment */}
      <section className="section-y bg-forest text-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="What guides us" title="Mission, vision & commitment." tone="light" />
          <Reveal stagger={0.12} as="ul" className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-ivory/10 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, body }) => (
              <li key={title} className="bg-forest p-8 sm:p-10">
                <Icon className="h-8 w-8 text-sage" strokeWidth={1.3} aria-hidden="true" />
                <h3 className="mt-8 font-serif text-3xl">{title}</h3>
                <p className="mt-4 leading-relaxed text-ivory/70">{body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Local focus */}
      <section className="section-y bg-ivory">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <ImageReveal src={images.homeBasket.src} alt={images.homeBasket.alt} from="left" className="aspect-[4/3] rounded-[1.75rem]" />
          <Reveal stagger={0.1}>
            <p className="eyebrow mb-5 flex items-center gap-2 text-leaf"><MapPin className="h-4 w-4" aria-hidden="true" /> Local farming focus</p>
            <h2 className="h-section text-forest">Grown here, for here.</h2>
            <p className="lede mt-7 text-muted">
              Our farm is in Rajahmundry, and so are the people we grow for. Being local means shorter journeys from our farm to your kitchen, and a team you can speak to directly about what&rsquo;s growing and what&rsquo;s available.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Growing approach */}
      <section className="section-y bg-cream">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal stagger={0.1} className="lg:order-1">
            <p className="eyebrow mb-5 text-leaf">Our growing approach</p>
            <h2 className="h-section text-forest">Soil-free. Pesticide-free. Carefully managed.</h2>
            <p className="lede mt-7 text-muted">
              Our plants grow hydroponically: their roots receive water and nutrients directly, in a controlled environment. That control helps us grow consistently and with care — and to keep our growing practices pesticide-free.
            </p>
            <div className="mt-10">
              <Button href="/why-hydroponics" variant="outline">Why Hydroponics</Button>
            </div>
          </Reveal>
          <ImageReveal src={images.aboutApproach.src} alt={images.aboutApproach.alt} from="right" label="Our approach" position="object-[62%_55%]" className="aspect-[4/3] rounded-[1.75rem] lg:order-2" />
        </div>
      </section>

      <FinalCta title="Taste the difference of greens grown nearby." />
    </>
  );
}
