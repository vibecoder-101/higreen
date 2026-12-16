import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { nav, site } from "@/config/site";
import { products } from "@/data/products";
import { wa } from "@/lib/whatsapp";
import { Wordmark } from "@/components/shared/Wordmark";
import { WhatsAppIcon, InstagramIcon } from "@/components/shared/BrandIcons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-botanical text-ivory">
      <div className="container-x pb-28 pt-20 md:pb-28 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Hi Greens — home" className="text-lg">
              <Wordmark tone="light" />
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-ivory/70">
              Fresh, pesticide-free hydroponic greens grown with care in Rajahmundry, Andhra Pradesh — for homes, kitchens and businesses.
            </p>
            <p className="mt-6 font-serif text-2xl text-sage">{site.tagline}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h2 className="eyebrow mb-5 text-sage">Explore</h2>
              <ul className="space-y-3 text-[0.95rem] text-ivory/75">
                {nav.map((n) => (
                  <li key={n.href}><Link className="transition-colors hover:text-ivory" href={n.href}>{n.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow mb-5 text-sage">Produce</h2>
              <ul className="space-y-3 text-[0.95rem] text-ivory/75">
                {products.map((p) => (
                  <li key={p.id}><Link className="transition-colors hover:text-ivory" href={`/what-we-grow#${p.id}`}>{p.name}</Link></li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow mb-5 text-sage">Business</h2>
              <ul className="space-y-3 text-[0.95rem] text-ivory/75">
                <li><Link className="hover:text-ivory" href="/business-franchise#b2b">B2B Supply</Link></li>
                <li><Link className="hover:text-ivory" href="/business-franchise#franchise">Franchise</Link></li>
                <li><Link className="hover:text-ivory" href="/business-franchise#enquiry">Business Enquiry</Link></li>
              </ul>
            </div>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="eyebrow mb-5 text-sage">Visit &amp; Contact</h2>
            <ul className="space-y-4 text-[0.95rem] text-ivory/80">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sage" strokeWidth={1.5} /><address className="not-italic">{site.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address></li>
              <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-sage" strokeWidth={1.5} /><span>{site.hours.days}<br />{site.hours.time}</span></li>
              <li><a href={site.phone.href} className="flex gap-3 hover:text-ivory"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-sage" strokeWidth={1.5} />{site.phone.display}</a></li>
              <li><a href={wa.general} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-ivory"><WhatsAppIcon className="mt-0.5 shrink-0 text-xl text-sage" />WhatsApp {site.whatsapp.display}</a></li>
              <li><a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-ivory"><InstagramIcon className="mt-0.5 shrink-0 text-xl text-sage" />{site.instagram.handle}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-ivory/10 pt-8 text-sm text-ivory/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Hi Greens. All rights reserved.</p>
          <p>Hydroponic farm · Rajahmundry, Andhra Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
