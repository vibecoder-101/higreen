import type { Metadata } from "next";
import { Droplets, FlaskConical, Gauge, Leaf, Sprout, Sun } from "lucide-react";
import { images } from "@/data/images";
import { faqs } from "@/data/faqs";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { Button } from "@/components/shared/Button";
import { HydroDiagram } from "@/components/storytelling/HydroDiagram";
import { Accordion } from "@/components/faq/Accordion";

export const metadata: Metadata = {
  title: "Why Hydroponics",
  description: "A simple guide to hydroponic farming — how it works, how plants receive water and nutrients, and how Hi Greens grows fresh greens in Rajahmundry.",
  alternates: { canonical: "/why-hydroponics" },
};

const benefits = [
  { icon: Gauge, title: "Closely managed conditions", body: "Water, nutrients and the growing environment can be monitored and adjusted." },
  { icon: Droplets, title: "Thoughtful water use", body: "In recirculating systems, solution not taken up by plants can return to the reservoir." },
  { icon: Leaf, title: "Pesticide-free practices", body: "At Hi Greens, we grow our produce without pesticides." },
  { icon: Sprout, title: "Clean, soil-free growing", body: "Because plants grow without soil, their leaves don’t grow in contact with it." },
];

const comparison = [
  { aspect: "Growing medium", hydro: "Water-based nutrient solution, with a support such as channels or net pots", soil: "Soil in open fields or beds" },
  { aspect: "Nutrients", hydro: "Dissolved in water and delivered directly to the roots", soil: "Drawn from the soil, often supplemented" },
  { aspect: "Water", hydro: "Delivered to roots; can be recirculated in many systems", soil: "Irrigation or rainfall across the field" },
  { aspect: "Environment", hydro: "Often grown under cover with managed conditions", soil: "Typically open to the weather" },
];

const hydroFaqs = faqs.filter((f) => ["what-is-hydroponics", "pesticide-free", "shelf-life"].includes(f.id));

export default function WhyHydroponicsPage() {
  return (
    <>
      <PageHero eyebrow="Why hydroponics" title="A better way to grow." intro="Hydroponics, explained simply — and why we chose it for our farm." image={images.greenhouseRows} />

      {/* 1. What is hydroponics */}
      <section className="section-y bg-cream">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-20">
          <SectionHeading eyebrow="01 · What is hydroponics?" title="Growing plants without soil." className="lg:col-span-5" />
          <Reveal stagger={0.1} className="space-y-6 text-lg leading-relaxed text-charcoal/85 lg:col-span-7">
            <p>
              Hydroponics is a method of growing plants where the roots receive water and dissolved nutrients directly, instead of drawing them from soil. The plant is held in place by a support — a channel, net pot or inert growing medium.
            </p>
            <p>
              Because everything the plant needs is delivered in the water, growers can see and manage what their plants receive. That&rsquo;s the heart of hydroponic farming: attention and control.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2 & 3. How it works / how plants receive water and nutrients */}
      <section className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="02 · How hydroponics works" title="How plants receive water and nutrients." intro="Explore the main parts of a recirculating system — select each step to see where it sits." className="mb-14" />
          <HydroDiagram />
        </div>
      </section>

      {/* 4. Controlled growing environments */}
      <section className="section-y bg-forest text-ivory">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <ImageReveal src={images.seedlings.src} alt={images.seedlings.alt} label="Illustrative" position="object-[55%_60%]" className="aspect-[4/3] rounded-[1.75rem]" />
          <Reveal stagger={0.1}>
            <p className="eyebrow mb-5 text-sage">03 · Controlled growing environments</p>
            <h2 className="h-section">Shelter, light and attention.</h2>
            <p className="lede mt-7 text-ivory/75">
              Hydroponic crops are often grown under cover, such as in a polyhouse. A covered environment helps protect plants from heavy rain and pests, and makes it easier to manage conditions as plants grow.
            </p>
            <ul className="mt-10 grid gap-5 sm:grid-cols-3">
              {[{ icon: Sun, t: "Light" }, { icon: Droplets, t: "Water" }, { icon: FlaskConical, t: "Nutrients" }].map(({ icon: Icon, t }) => (
                <li key={t} className="flex items-center gap-3 border-t border-ivory/15 pt-5">
                  <Icon className="h-5 w-5 text-sage" strokeWidth={1.5} aria-hidden="true" /> <span>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 5. Benefits */}
      <section className="section-y bg-cream">
        <div className="container-x">
          <SectionHeading eyebrow="04 · Benefits of hydroponic growing" title="Why it works for fresh greens." className="mb-14" />
          <Reveal stagger={0.1} as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-[1.5rem] bg-white p-7">
                <Icon className="h-7 w-7 text-leaf" strokeWidth={1.4} aria-hidden="true" />
                <h3 className="mt-7 font-serif text-2xl leading-snug text-forest">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 6. Comparison */}
      <section className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="05 · Hydroponics and soil growing" title="Two ways to grow, side by side." intro="Both methods can produce good food. Here is how they differ." className="mb-12" />
          <Reveal>
            <div className="overflow-hidden rounded-[1.5rem] border border-line bg-white">
              <table className="w-full text-left">
                <caption className="sr-only">Comparison of hydroponic and conventional soil growing</caption>
                <thead className="bg-forest text-ivory">
                  <tr>
                    <th scope="col" className="hidden p-5 font-medium md:table-cell md:w-1/5">Aspect</th>
                    <th scope="col" className="p-5 font-medium">Hydroponic</th>
                    <th scope="col" className="p-5 font-medium">Conventional soil</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.aspect} className="border-t border-line align-top">
                      <th scope="row" className="hidden p-5 font-serif text-xl font-normal text-forest md:table-cell">{row.aspect}</th>
                      <td className="p-5 text-charcoal/85"><span className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-leaf md:hidden">{row.aspect}</span>{row.hydro}</td>
                      <td className="p-5 text-muted"><span className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-muted md:hidden">&nbsp;</span>{row.soil}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Hi Greens approach */}
      <section className="section-y bg-cream">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-20">
          <SectionHeading eyebrow="06 · The Hi Greens growing approach" title="How we put it into practice." className="lg:col-span-5" />
          <Reveal stagger={0.1} className="lg:col-span-7">
            <ol className="space-y-8">
              {[
                ["Controlled hydroponic growing", "Our greens grow hydroponically, with water and nutrients delivered directly to their roots."],
                ["Pesticide-free practices", "We grow our produce without pesticides."],
                ["Harvested and packed with care", "Produce is handled carefully from the farm to our customers."],
                ["Direct from the farm", "You order directly from our team on WhatsApp — no middlemen in the conversation."],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-6 border-b border-line pb-8">
                  <span className="font-serif text-2xl text-leaf">0{i + 1}</span>
                  <div>
                    <h3 className="font-serif text-2xl text-forest">{t}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/what-we-grow">Explore Our Produce</Button>
              <Button href="/about" variant="outline">About Hi Greens</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="section-y bg-ivory">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <SectionHeading eyebrow="07 · FAQs" title="Hydroponics questions." className="lg:col-span-4" />
          <div className="lg:col-span-8">
            <Accordion items={hydroFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}
