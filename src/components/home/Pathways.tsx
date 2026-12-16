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
    eyebrow: "Restaurants · Hotels · Retail",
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
        <Reveal stagger={0.08} className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <p className="eyebrow text-leaf">Two ways to grow with us</p>
          <h2 className="h-section max-w-2xl text-forest md:text-right">Fresh produce, wherever it&rsquo;s needed.</h2>
        </Reveal>
        <Reveal stagger={0.15} className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {cards.map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className="group relative isolate flex h-full min-h-[32rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-forest p-7 text-white shadow-[0_30px_60px_-35px_rgba(7,62,25,0.55)] outline-offset-4 sm:min-h-[36rem] sm:p-10 lg:min-h-[40rem]"
            >
              <Image
                src={c.image.src}
                alt={c.image.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                quality={85}
                className={`-z-10 object-cover ${c.position} transition-transform duration-[1.4s] ease-[var(--ease-premium)] group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
              />
              {/* Subtle forest gradient — only the lower part, so the photo stays clear above the copy */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest/95 from-10% via-forest/55 via-40% to-transparent to-70%" />
              <p className="eyebrow mb-4 text-sage">{c.eyebrow}</p>
              <h3 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-none">{c.title}</h3>
              <p className="mt-5 max-w-md text-white/85">{c.body}</p>
              <span className="mt-8 inline-flex items-center gap-3 font-medium">
                <span className="border-b border-white/40 pb-1 transition-colors group-hover:border-white">{c.cta}</span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-forest transition-transform duration-500 group-hover:rotate-45">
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
