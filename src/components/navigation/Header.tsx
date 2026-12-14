"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { nav } from "@/config/site";
import { wa } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Wordmark } from "@/components/shared/Wordmark";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";
import { MobileNav } from "./MobileNav";

/** Routes whose hero is a dark, full-bleed image — header starts transparent there. */
const darkHeroRoutes = new Set(nav.map((n) => n.href));

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer on route change
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  const transparent = darkHeroRoutes.has(pathname as (typeof nav)[number]["href"]) && !scrolled;

  return (
    <>
      <header
        className={cn(
          "site-header fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color,opacity] duration-500 ease-[var(--ease-premium)]",
          transparent ? "bg-transparent text-ivory" : "bg-ivory/92 text-forest shadow-[0_1px_0_var(--color-line)] backdrop-blur-md"
        )}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
          <Link href="/" aria-label="Hi Greens — home" className="shrink-0 text-[0.95rem] lg:text-base">
            <Wordmark tone={transparent ? "light" : "dark"} />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {nav.slice(1).map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative py-2 text-[0.9rem] font-medium transition-opacity hover:opacity-100",
                        active ? "opacity-100" : "opacity-75",
                        "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500",
                        active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={wa.general}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Hi Greens on WhatsApp"
              className={cn(
                "hidden h-11 w-11 items-center justify-center rounded-full border text-xl transition-colors sm:inline-flex",
                transparent ? "border-ivory/35 hover:bg-ivory hover:text-forest" : "border-forest/20 hover:bg-forest hover:text-ivory"
              )}
            >
              <WhatsAppIcon />
            </a>
            <Link
              href="/what-we-grow"
              className={cn(
                "hidden h-11 items-center rounded-full px-5 text-sm font-medium transition-colors sm:inline-flex",
                transparent ? "bg-ivory text-forest hover:bg-white" : "bg-forest text-ivory hover:bg-botanical"
              )}
            >
              Order Produce
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full xl:hidden"
            >
              <Menu className="h-6 w-6" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>
      <MobileNav open={open} onClose={() => setOpen(false)} pathname={pathname} />
    </>
  );
}
