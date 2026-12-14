import { images } from "@/data/images";
import { Button } from "@/components/shared/Button";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { Reveal } from "@/components/shared/Reveal";

export function FarmStory() {
  return (
    <section className="section-y overflow-hidden bg-cream">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
        <ImageReveal src={images.farmStory.src} alt={images.farmStory.alt} from="left" className="aspect-[4/5] rounded-[1.75rem] sm:aspect-[16/11] lg:col-span-7 lg:aspect-[5/6]" sizes="(min-width: 1024px) 58vw, 100vw" />
        <Reveal stagger={0.1} className="lg:col-span-5">
          <p className="eyebrow mb-5 text-leaf">Our farm story</p>
          <h2 className="h-section text-forest">Rooted in Rajahmundry. Growing for the Future.</h2>
          <p className="lede mt-7 text-muted">
            Hi Greens aims to bring fresh, carefully grown produce closer to our local community. From our farm in Katheru, we grow leafy greens and herbs hydroponically — so families and kitchens across Rajahmundry can enjoy produce grown nearby.
          </p>
          <div className="mt-10">
            <Button href="/about" variant="outline">Discover Our Story</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
