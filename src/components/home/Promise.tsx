import Image from "next/image";
import { Droplets, Leaf, Sprout, Thermometer } from "lucide-react";
import { GrowhouseStage } from "@/components/growhouse/GrowhouseStage";
import { Reveal } from "@/components/shared/Reveal";
import { images } from "@/data/images";

/** In the order the growhouse goes up: frame, cover, water, crop. */
const promises = [
  { icon: Thermometer, title: "Controlled hydroponic growing", body: "Plants grow in a managed environment where water, nutrients and conditions are closely monitored." },
  { icon: Leaf, title: "Pesticide-free growing practices", body: "We grow without pesticides, so you can bring greens home with confidence." },
  { icon: Droplets, title: "Water-conscious farming approach", body: "Hydroponic systems deliver water directly to the roots, helping us use it thoughtfully." },
  { icon: Sprout, title: "Freshly harvested produce", body: "Greens are harvested and packed with care before they make their way to you." },
];

export function HiGreensPromise() {
  return (
    <GrowhouseStage>
      <div data-stage className="growhouse-stage">
        <canvas aria-hidden="true" />
        <div className="growhouse-copy container-x">
          <div data-heading>
            <Reveal stagger={0.1}>
              <p className="eyebrow mb-4 text-sage">The Hi Greens Promise</p>
              <h2 className="h-section">Grown with care. Delivered fresh.</h2>
            </Reveal>
          </div>
          <Image src={images.growhouse.src} alt={images.growhouse.alt} width={1800} height={600} sizes="(min-width: 88rem) 82rem, 100vw" className="growhouse-still" />
          <div data-captions>
            <div aria-hidden="true" className="growhouse-steps">
              {promises.map((p, i) => <span key={p.title} className="growhouse-line"><span data-fill={i} /></span>)}
            </div>
            <ul className="growhouse-list">
              {promises.map(({ icon: Icon, title, body }, i) => (
                <li key={title} data-chapter={i}>
                  <span aria-hidden="true" className="growhouse-line"><span data-fill={i} /></span>
                  <div className="growhouse-text">
                    <Icon className="h-6 w-6 text-sage" strokeWidth={1.4} aria-hidden="true" />
                    <h3 className="mt-4 font-serif text-[1.4rem] leading-snug xl:text-2xl">{title}</h3>
                    <p className="mt-2 leading-relaxed text-ivory/80">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </GrowhouseStage>
  );
}
