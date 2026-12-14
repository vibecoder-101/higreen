"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Phone, X } from "lucide-react";
import { nav, site } from "@/config/site";
import { wa } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Wordmark } from "@/components/shared/Wordmark";
import { WhatsAppIcon, InstagramIcon } from "@/components/shared/BrandIcons";

interface Props {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileNav({ open, onClose, pathname }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a, button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("button")?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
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
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-forest text-ivory xl:hidden"
          initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
          exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="container-x flex h-[4.5rem] shrink-0 items-center justify-between">
            <Link href="/" onClick={onClose} className="text-[0.95rem]" aria-label="Hi Greens — home">
              <Wordmark tone="light" />
            </Link>
            <button type="button" onClick={onClose} aria-label="Close menu" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25">
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
          <nav aria-label="Mobile" className="container-x flex-1 pt-6">
            <ul>
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduce ? 0 : 0.15 + i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-ivory/10"
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn("flex items-center justify-between py-4 font-serif text-[1.9rem] leading-tight", pathname === item.href ? "text-ivory" : "text-ivory/70")}
                  >
                    {item.label}
                    {pathname === item.href && <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>
          <div className="container-x grid shrink-0 gap-3 pb-8 pt-8">
            <a href={wa.order} target="_blank" rel="noopener noreferrer" className="flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-ivory px-6 py-3.5 font-medium text-forest">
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
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
