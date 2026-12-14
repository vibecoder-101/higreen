import { Building2, Handshake } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { Reveal } from "@/components/shared/Reveal";

export function BusinessCta() {
  return (
    <section className="relative overflow-hidden bg-forest text-ivory">
      <svg aria-hidden="true" viewBox="0 0 600 600" className="pointer-events-none absolute -right-40 -top-24 h-[42rem] w-[42rem] text-botanical opacity-70">
        <path d="M300 560C300 330 190 140 40 60c0 240 110 420 260 500Z" fill="currentColor" />
        <path d="M300 560c0-200 90-360 240-420 0 210-90 360-240 420Z" fill="currentColor" opacity="0.6" />
      </svg>
      <div className="container-x section-y relative grid gap-12 lg:grid-cols-12 lg:items-end">
        <Reveal stagger={0.1} className="lg:col-span-7">
          <p className="eyebrow mb-5 text-sage">Business partnerships</p>
          <h2 className="display text-[clamp(2.6rem,6vw,5.75rem)]">Let&rsquo;s Grow Something Together.</h2>
        </Reveal>
        <Reveal stagger={0.1} className="lg:col-span-5">
          <p className="lede text-ivory/75">
            Hi Greens works with restaurants, hotels and retail businesses looking for fresh hydroponic produce. We also offer franchise opportunities for entrepreneurs interested in hydroponic farming.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/business-franchise#b2b" variant="light" icon={<Building2 className="h-[1em] w-[1em]" strokeWidth={1.6} />}>B2B Supply Enquiry</Button>
            <Button href="/business-franchise#franchise" variant="outline-light" icon={<Handshake className="h-[1em] w-[1em]" strokeWidth={1.6} />}>Franchise Opportunities</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
