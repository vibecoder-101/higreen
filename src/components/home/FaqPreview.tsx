import { faqs, homeFaqIds } from "@/data/faqs";
import { Accordion } from "@/components/faq/Accordion";
import { Button } from "@/components/shared/Button";
import { Reveal } from "@/components/shared/Reveal";

export function FaqPreview() {
  const items = homeFaqIds.map((id) => faqs.find((f) => f.id === id)!).filter(Boolean);
  return (
    <section className="section-y bg-ivory">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <Reveal stagger={0.1} className="lg:col-span-4">
          <p className="eyebrow mb-5 text-earth">FAQ</p>
          <h2 className="h-section text-forest">Questions, answered.</h2>
          <div className="mt-8">
            <Button href="/faq" variant="outline">View All FAQs</Button>
          </div>
        </Reveal>
        <div className="lg:col-span-8">
          <Accordion items={items} />
        </div>
      </div>
    </section>
  );
}
