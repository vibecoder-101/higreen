"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { site } from "@/config/site";
import { wa } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";

/** Mobile: bottom action bar. Desktop: floating WhatsApp button. */
export function StickyWhatsApp() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky-cta">
      {/* Mobile bar */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ivory/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-500 ease-[var(--ease-premium)] md:hidden",
          visible ? "translate-y-0" : "translate-y-full"
        )}
      >
        <div className="flex gap-2.5">
          <a href={site.phone.href} aria-label={`Call Hi Greens on ${site.phone.display}`} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-forest/20 text-forest">
            <Phone className="h-5 w-5" strokeWidth={1.6} />
          </a>
          <a href={wa.order} target="_blank" rel="noopener noreferrer" className="flex h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-forest font-medium text-ivory">
            <WhatsAppIcon className="text-xl" /> Order on WhatsApp
          </a>
        </div>
      </div>
      {/* Desktop floating button */}
      <a
        href={wa.general}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Hi Greens on WhatsApp"
        className={cn(
          "fixed bottom-6 right-6 z-40 hidden h-14 items-center gap-2.5 rounded-full bg-forest pl-4 pr-5 text-ivory shadow-[0_12px_40px_-12px_rgba(7,62,25,0.6)] transition-all duration-500 ease-[var(--ease-premium)] hover:bg-botanical md:flex",
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        <WhatsAppIcon className="text-2xl" />
        <span className="text-sm font-medium">Chat with us</span>
      </a>
    </div>
  );
}
