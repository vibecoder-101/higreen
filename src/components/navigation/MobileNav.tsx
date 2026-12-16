"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Phone } from "lucide-react";
import { mainNav, site } from "@/config/site";
import { wa } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { WhatsAppIcon, InstagramIcon } from "@/components/shared/BrandIcons";

interface Props {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

interface MenuItem {
  label: string;
  href: string;
  children?: ReadonlyArray<{ label: string; href: string }>;
}

const items: MenuItem[] = [...mainNav.map((i) => ({ ...i }) as MenuItem), { label: "FAQ", href: "/faq" }];

/** Slide-down panel beneath the header; the logo and close button stay visible above it. */
export function MobileNav({ open, onClose, pathname }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const onResize = () => window.innerWidth >= 1280 && onClose();
    window.addEventListener("resize", onResize);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-nav"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-x-0 bottom-0 top-20 z-[45] flex flex-col overflow-y-auto overscroll-contain bg-forest text-ivory xl:hidden"
          initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
          exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav aria-label="Mobile" className="container-x flex-1 pt-4">
            <ul>
              {items.map((item, i) => {
                const active = item.href === "/" ? pathname === "/" : pathname === item.href;
                return (
                  <motion.li
                    key={item.href}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduce ? 0 : 0.12 + i * 0.035, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-ivory/10"
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={cn("flex min-h-14 items-center justify-between gap-4 py-3 font-serif text-[1.65rem] leading-tight", active ? "text-ivory" : "text-ivory/75")}
                    >
                      {item.label}
                      {active && <span className="h-2 w-2 shrink-0 rounded-full bg-leaf" aria-hidden="true" />}
                    </Link>
                    {item.children && (
                      <ul className="-mt-1 grid grid-cols-2 gap-2 pb-4">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} onClick={onClose} className="flex min-h-12 items-center rounded-xl bg-ivory/[0.06] px-4 text-[0.95rem] text-ivory/85">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </nav>
          <div className="container-x grid shrink-0 gap-3 pb-[max(2rem,env(safe-area-inset-bottom))] pt-6">
            <a href={wa.order} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-ivory px-6 font-semibold text-forest">
              <WhatsAppIcon className="text-xl" /> Order on WhatsApp
            </a>
            <div className="grid grid-cols-2 gap-3">
              <a href={site.phone.href} className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-ivory/25 px-4 text-sm">
                <Phone className="h-4 w-4" strokeWidth={1.6} /> Call us
              </a>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-ivory/25 px-4 text-sm">
                <InstagramIcon className="text-base" /> Instagram
              </a>
            </div>
            <p className="pt-2 text-center text-xs text-ivory/50">{site.hours.days} · {site.hours.time}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
