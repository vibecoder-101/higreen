import Image from "next/image";
import { site } from "@/config/site";
import { instagramTiles } from "@/data/images";
import { Button } from "@/components/shared/Button";
import { Reveal } from "@/components/shared/Reveal";
import { InstagramIcon } from "@/components/shared/BrandIcons";

/**
 * Grid prepared for real farm photos from @higreenfarms. Tiles link to the
 * profile; they are not presented as individual Instagram posts.
 */
export function InstagramGrid() {
  return (
    <section className="section-y bg-cream">
      <div className="container-x">
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal stagger={0.1}>
            <p className="eyebrow mb-5 text-leaf">Farm updates</p>
            <h2 className="h-section text-forest">Follow the Freshness.</h2>
            <p className="lede mt-5 max-w-lg text-muted">See what&rsquo;s growing at the farm — follow {site.instagram.handle} on Instagram.</p>
          </Reveal>
          <Button href={site.instagram.url} variant="outline" icon={<InstagramIcon />}>Follow {site.instagram.handle}</Button>
        </div>
        <Reveal stagger={0.06} className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {instagramTiles.map((t) => (
            <a key={t.src} href={site.instagram.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${site.instagram.handle} on Instagram`} className="group relative aspect-square overflow-hidden rounded-2xl bg-sage/30">
              <Image src={t.src} alt="" fill sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw" quality={70} className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover:scale-110" />
              <span className="absolute inset-0 flex items-center justify-center bg-forest/0 text-3xl text-ivory opacity-0 transition-all duration-500 group-hover:bg-forest/45 group-hover:opacity-100">
                <InstagramIcon />
              </span>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
