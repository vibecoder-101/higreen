"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/motion";
import { wa } from "@/lib/whatsapp";
import { Button } from "@/components/shared/Button";
import { Reveal } from "@/components/shared/Reveal";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";

const steps = [
  { title: "Browse our produce.", body: "Explore our leafy greens, herbs and exotic vegetables." },
  { title: "Send your requirements through WhatsApp.", body: "Tell us what you need — one tap opens a prefilled message." },
  { title: "Confirm availability and delivery with our team.", body: "We confirm availability, quantity, price and delivery details with you." },
];

export function OrderSteps() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        gsap.fromTo("[data-rule]", { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "power2.inOut", stagger: 0.35, scrollTrigger: { trigger: "[data-rules]", start: "top 80%", once: true } });
      });
      return () => mm.revert();
    },
    { scope: root }
  );
  return (
    <section ref={root} className="section-y bg-ivory">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal stagger={0.1}>
            <p className="eyebrow mb-4 text-earth">How to order</p>
            <h2 className="h-section max-w-2xl text-forest">Ordering is as simple as a message.</h2>
          </Reveal>
          <Button href={wa.order} icon={<WhatsAppIcon />} className="shrink-0 self-start md:self-auto">Start Your Order</Button>
        </div>
        <div data-rules className="mt-12 md:mt-16">
          <Reveal stagger={0.18} as="ol" className="grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map(({ title, body }, i) => (
              <li key={title} className="relative pt-7">
                <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-earth" />
                <span className="font-serif text-5xl leading-none text-earth">{i + 1}</span>
                <h3 className="mt-5 max-w-xs font-serif text-2xl leading-snug text-forest">{title}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-muted">{body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
