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
  },
  {
    eyebrow: "Restaurants · Hotels · Retail",
    title: "For Your Business",
    body: "Reliable produce partnerships for restaurants, hotels, stores and growing businesses.",
    cta: "Explore Business Opportunities",
    href: "/business-franchise",
    image: images.pathwayBusiness,
  },
];

export function Pathways() {
  return (
    <section id="pathways" className="section-y bg-cream">
      <div className="container-x">
        <Reveal stagger={0.08} className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <p className="eyebrow text-leaf">Two ways to grow with us</p>
          <h2 className="h-section max-w-2xl text-forest md:text-right">Fresh produce, wherever it&rsquo;s needed.</h2>
        </Reveal>
        <Reveal stagger={0.15} className="grid gap-5 md:grid-cols-2 md:gap-6">
          {cards.map((c) => (
            <Link key={c.title} href={c.href} className="group relative isolate flex min-h-[30rem] flex-col justify-end overflow-hidden rounded-[1.75rem] p-7 text-ivory sm:min-h-[36rem] sm:p-10 lg:min-h-[42rem]">
              <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" quality={80} className="-z-10 object-cover transition-transform duration-[1.6s] ease-[var(--ease-premium)] group-hover:scale-[1.05]" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/45 to-transparent transition-opacity duration-700 group-hover:opacity-95" />
              <p className="eyebrow mb-4 text-sage">{c.eyebrow}</p>
              <h3 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-none">{c.title}</h3>
              <p className="mt-5 max-w-md text-ivory/80">{c.body}</p>
              <span className="mt-8 inline-flex items-center gap-3 font-medium">
                <span className="border-b border-ivory/40 pb-1 transition-colors group-hover:border-ivory">{c.cta}</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory text-forest transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
