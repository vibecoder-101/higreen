import { Button } from "@/components/shared/Button";
import { Reveal } from "@/components/shared/Reveal";
import { hasBusinessFilm } from "@/lib/media";
import { BusinessFilm } from "./BusinessFilm";

export function BusinessCta() {
  return (
    <section className="bg-forest text-ivory">
      <BusinessFilm available={hasBusinessFilm()} className="aspect-[4/3] w-full sm:aspect-video md:aspect-[2.6/1]" />
      <div className="container-x section-y grid gap-x-16 gap-y-8 lg:grid-cols-12 lg:items-end">
        <Reveal stagger={0.1} className="lg:col-span-7">
          <p className="eyebrow mb-4 text-sage">Business partnerships</p>
          <h2 className="display">Let&rsquo;s Grow Something Together.</h2>
        </Reveal>
        <Reveal stagger={0.1} className="lg:col-span-5">
          <p className="lede text-ivory/85">
            Hi Greens works with restaurants, hotels and retail businesses looking for fresh hydroponic produce. We also offer franchise opportunities for entrepreneurs interested in hydroponic farming.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/business-franchise#b2b" variant="light">B2B Supply Enquiry</Button>
            <Button href="/business-franchise#franchise" variant="outline-light">Franchise Opportunities</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
