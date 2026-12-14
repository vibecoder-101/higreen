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
    <section className="section-y bg-ivory">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <Reveal stagger={0.1} className="lg:col-span-4">
          <p className="eyebrow mb-5 text-leaf">The Hi Greens Promise</p>
          <h2 className="h-section text-forest">Grown with care. Delivered fresh.</h2>
        </Reveal>
        <Reveal stagger={0.12} as="ul" className="grid gap-x-10 border-t border-line sm:grid-cols-2 lg:col-span-8">
          {promises.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className="flex gap-5 border-b border-line py-8 sm:py-10">
              <span className="font-serif text-sm text-muted">0{i + 1}</span>
              <div>
                <Icon className="mb-5 h-7 w-7 text-leaf" strokeWidth={1.4} aria-hidden="true" />
                <h3 className="font-serif text-2xl leading-snug text-forest">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{body}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
