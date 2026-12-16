import Image from "next/image";
import type { Product } from "@/data/products";
import { wa } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  return (
    <article id={product.id} className="group flex h-full scroll-mt-28 flex-col">
      <div className="relative aspect-square overflow-hidden rounded-md bg-ivory">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 24vw, (min-width: 480px) 48vw, 92vw"
          quality={88}
          className="object-cover transition-transform duration-1000 ease-[var(--ease-premium)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-[1.6rem] leading-tight text-forest">{product.name}</h3>
          {product.localName && <p className="shrink-0 text-sm text-earth">{product.localName}</p>}
        </div>
        <p className="mt-2 flex-1 leading-relaxed text-muted">{product.description}</p>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
          <span className="text-sm text-muted">{product.availability}</span>
          <a
            href={wa.product(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} on WhatsApp`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 text-sm font-medium text-ivory transition-colors hover:bg-earth"
          >
            <WhatsAppIcon className="text-lg" /> Order
          </a>
        </div>
      </div>
    </article>
  );
}
