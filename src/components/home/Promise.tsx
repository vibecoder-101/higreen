import { Droplets, Leaf, Sprout, Thermometer } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";

export const promises = [
  { icon: Leaf, title: "Pesticide-free growing practices", body: "We grow without pesticides, so you can bring greens home with confidence." },
  { icon: Thermometer, title: "Controlled hydroponic growing", body: "Plants grow in a managed environment where water, nutrients and conditions are closely monitored." },
  { icon: Sprout, title: "Freshly harvested produce", body: "Greens are harvested and packed with care before they make their way to you." },
  { icon: Droplets, title: "Water-conscious farming approach", body: "Hydroponic systems deliver water directly to the roots, helping us use it thoughtfully." },
];

export function HiGreensPromise() {
  return (
    <section className="section-y bg-forest text-ivory">
      <div className="container-x">
        <Reveal stagger={0.1} className="grid gap-x-16 gap-y-4 lg:grid-cols-12 lg:items-end">
          <p className="eyebrow text-sage lg:col-span-12">The Hi Greens Promise</p>
          <h2 className="h-section lg:col-span-8">Grown with care. Delivered fresh.</h2>
        </Reveal>
        <Reveal stagger={0.12} as="ul" className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {promises.map(({ icon: Icon, title, body }) => (
            <li key={title} className="border-t border-sage/50 pt-6">
              <Icon className="h-7 w-7 text-sage" strokeWidth={1.4} aria-hidden="true" />
              <h3 className="mt-6 font-serif text-2xl leading-snug">{title}</h3>
              <p className="mt-3 leading-relaxed text-ivory/80">{body}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
