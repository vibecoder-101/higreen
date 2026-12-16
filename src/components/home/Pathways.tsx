import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { images } from "@/data/images";
import { Reveal } from "@/components/shared/Reveal";

const cards = [
  {
    eyebrow: "Households",
    title: "For Your Home",
    body: "Discover fresh greens for your everyday meals. Explore our produce and order directly through WhatsApp.",
    cta: "Explore Produce",
    href: "/what-we-grow",
    image: images.pathwayHome,
    position: "object-[50%_45%]",
  },
  {
    eyebrow: "Restaurants, hotels and retail",
    title: "For Your Business",
    body: "Reliable produce partnerships for restaurants, hotels, stores and growing businesses.",
    cta: "Explore Business Opportunities",
    href: "/business-franchise",
    image: images.pathwayBusiness,
    position: "object-[62%_35%]",
  },
];

export function Pathways() {
  return (
    <section id="pathways" className="section-y bg-cream">
      <div className="container-x">
        <Reveal stagger={0.08} className="mb-10 md:mb-14">
          <p className="eyebrow mb-4 text-earth">Two ways to grow with us</p>
          <h2 className="h-section max-w-2xl text-forest">Fresh produce, wherever it&rsquo;s needed.</h2>
        </Reveal>
        <Reveal stagger={0.15} className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {cards.map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className="group relative isolate flex h-full flex-col overflow-hidden rounded-md bg-forest text-ivory outline-offset-4"
            >
              <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[3/2]">
              <div className="scroll-settle absolute inset-0">
              <Image
                src={c.image.src}
                alt={c.image.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                quality={88}
                className={`object-cover ${c.position} transition-transform duration-1000 ease-[var(--ease-premium)] group-hover:scale-[1.03]`}
              />
              </div>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-9">
              <p className="eyebrow mb-4 text-sage">{c.eyebrow}</p>
              <h3 className="font-serif text-[clamp(2rem,3.4vw,3.2rem)] leading-none">{c.title}</h3>
              <p className="mt-4 max-w-md flex-1 leading-relaxed text-ivory/85">{c.body}</p>
              <span className="mt-7 flex items-center justify-between gap-3 font-medium">
                <span className="border-b border-ivory/40 pb-1 transition-colors group-hover:border-ivory">{c.cta}</span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream text-forest transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </span>
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
