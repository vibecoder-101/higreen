"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { mainNav } from "@/config/site";
import { wa } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Wordmark } from "@/components/shared/Wordmark";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";
import { MobileNav } from "./MobileNav";

type NavItem = (typeof mainNav)[number];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

/**
 * Forest-green header, constant 80px height.
 * Over a page's dark hero it starts transparent (with a soft top scrim for
 * contrast) and turns solid forest green with a hairline border on scroll.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  const solid = scrolled || open;

  return (
    <>
      <header
        className={cn(
          "site-header fixed inset-x-0 top-0 z-50 h-20 bg-no-repeat text-ivory transition-[background-color,border-color,box-shadow] duration-500 ease-[var(--ease-premium)]",
          solid
            ? "border-b border-ivory/10 bg-forest shadow-[0_10px_30px_-18px_rgba(0,0,0,0.6)]"
            : "border-b border-transparent bg-gradient-to-b from-forest/70 via-forest/25 to-transparent"
        )}
      >
        <div className="container-x flex h-full items-center justify-between gap-6 xl:grid xl:grid-cols-[1fr_auto_1fr]">
          <Link href="/" aria-label="Hi Greens — home" className="relative z-10 shrink-0 text-[0.92rem] sm:text-base">
            <Wordmark tone="light" />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  {"children" in item ? <BusinessMenu item={item} pathname={pathname} /> : <NavLink href={item.href} label={item.label} active={isActive(pathname, item.href)} />}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-end gap-2">
            <a
              href={wa.order}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-11 items-center gap-2 rounded-full bg-ivory px-5 text-[0.88rem] font-semibold text-forest transition-colors hover:bg-white sm:inline-flex"
            >
              <WhatsAppIcon className="text-lg" />
              <span>Order on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 transition-colors hover:bg-ivory/10 xl:hidden"
            >
              <span className="sr-only">Menu</span>
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span className={cn("absolute left-0 block h-[1.5px] w-5 rounded bg-current transition-transform duration-300", open ? "top-[5px] rotate-45" : "top-0")} />
                <span className={cn("absolute left-0 top-[5px] block h-[1.5px] w-5 rounded bg-current transition-opacity duration-200", open && "opacity-0")} />
                <span className={cn("absolute left-0 block h-[1.5px] w-5 rounded bg-current transition-transform duration-300", open ? "top-[5px] -rotate-45" : "top-[10px]")} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MobileNav open={open} onClose={() => setOpen(false)} pathname={pathname} />
    </>
  );
}

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative inline-flex h-10 items-center whitespace-nowrap px-3.5 text-[0.9rem] font-medium tracking-[0.01em] transition-colors",
        active ? "text-ivory" : "text-ivory/70 hover:text-ivory",
        "after:absolute after:bottom-1 after:left-3.5 after:right-3.5 after:h-[2px] after:origin-left after:rounded-full after:transition-transform after:duration-500 after:ease-[var(--ease-premium)]",
        active ? "after:scale-x-100 after:bg-leaf" : "after:scale-x-0 after:bg-sage hover:after:scale-x-100"
      )}
    >
      {label}
    </Link>
  );
}

function BusinessMenu({ item, pathname }: { item: Extract<NavItem, { children: unknown }>; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = isActive(pathname, item.href);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "relative inline-flex h-10 items-center gap-1 whitespace-nowrap px-3.5 text-[0.9rem] font-medium transition-colors",
          active || open ? "text-ivory" : "text-ivory/70 hover:text-ivory",
          "after:absolute after:bottom-1 after:left-3.5 after:right-7 after:h-[2px] after:rounded-full after:transition-transform after:duration-500",
          active ? "after:scale-x-100 after:bg-leaf" : "after:scale-x-0"
        )}
      >
        {item.label}
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", open && "rotate-180")} strokeWidth={2} aria-hidden="true" />
      </button>
      <div
        className={cn(
          "absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3 transition-[opacity,transform] duration-300 ease-[var(--ease-premium)]",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        )}
      >
        <ul className="overflow-hidden rounded-2xl border border-line bg-ivory p-2 text-charcoal shadow-[0_24px_60px_-24px_rgba(7,62,25,0.45)]">
          {item.children.map((c) => (
            <li key={c.href}>
              <Link href={c.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 transition-colors hover:bg-cream">
                <span className="block font-serif text-lg text-forest">{c.label}</span>
                <span className="mt-0.5 block text-[0.82rem] leading-snug text-muted">{c.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
