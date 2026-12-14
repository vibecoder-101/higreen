import { MessageCircle, PackageCheck, ShoppingBasket } from "lucide-react";
import { wa } from "@/lib/whatsapp";
import { Button } from "@/components/shared/Button";
import { Reveal } from "@/components/shared/Reveal";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";

const steps = [
  { icon: ShoppingBasket, title: "Browse our produce.", body: "Explore our leafy greens, herbs and exotic vegetables." },
  { icon: MessageCircle, title: "Send your requirements through WhatsApp.", body: "Tell us what you need — one tap opens a prefilled message." },
  { icon: PackageCheck, title: "Confirm availability and delivery with our team.", body: "We confirm availability, quantity, price and delivery details with you." },
];

export function OrderSteps() {
  return (
    <section className="section-y bg-ivory">
      <div className="container-x">
        <Reveal stagger={0.1} className="mx-auto mb-14 max-w-3xl text-center md:mb-20">
          <p className="eyebrow mb-5 text-leaf">How to order</p>
          <h2 className="h-section text-forest">Ordering is as simple as a message.</h2>
        </Reveal>
        <Reveal stagger={0.14} as="ol" className="relative grid gap-12 md:grid-cols-3 md:gap-8">
          {steps.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className="relative text-center">
              {i < steps.length - 1 && <span aria-hidden="true" className="absolute left-[calc(50%+3.5rem)] right-[calc(-50%+3.5rem)] top-10 hidden border-t border-dashed border-forest/25 md:block" />}
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cream text-forest">
                <Icon className="h-8 w-8" strokeWidth={1.3} aria-hidden="true" />
              </span>
              <p className="eyebrow mt-7 text-muted">Step {i + 1}</p>
              <h3 className="mx-auto mt-3 max-w-xs font-serif text-2xl leading-snug text-forest">{title}</h3>
              <p className="mx-auto mt-3 max-w-xs leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </Reveal>
        <div className="mt-16 flex justify-center">
          <Button href={wa.order} icon={<WhatsAppIcon />}>Start Your Order</Button>
        </div>
      </div>
    </section>
  );
}
