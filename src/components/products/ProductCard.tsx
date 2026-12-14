import Image from "next/image";
import type { Product } from "@/data/products";
import { wa } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";

const availabilityTone: Record<Product["availability"], string> = {
  "Ask for availability": "bg-cream text-earth",
  Available: "bg-leaf/15 text-botanical",
  Seasonal: "bg-sage/30 text-botanical",
  "Currently unavailable": "bg-charcoal/10 text-muted",
};

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  return (
    <article id={product.id} className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[1.5rem] bg-white">
      <div className="relative aspect-[4/5] overflow-hidden bg-cream">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          quality={80}
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-premium)] group-hover:scale-[1.06]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-forest backdrop-blur-sm">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-[1.7rem] leading-tight text-forest">{product.name}</h3>
        </div>
        {product.localName && <p className="mt-1 text-sm font-medium tracking-wide text-leaf">{product.localName}</p>}
        <p className="mt-3 flex-1 leading-relaxed text-muted">{product.description}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <span className={cn("rounded-full px-3 py-1.5 text-xs font-medium", availabilityTone[product.availability])}>{product.availability}</span>
          <a
            href={wa.product(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} on WhatsApp`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-4 text-sm font-medium text-ivory transition-colors hover:bg-botanical"
          >
            <WhatsAppIcon className="text-lg" /> Order
          </a>
        </div>
      </div>
    </article>
  );
}
