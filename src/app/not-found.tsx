import { Button } from "@/components/shared/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-forest pt-24 text-ivory">
      <div className="container-x text-center">
        <p className="eyebrow mb-6 text-sage">Page not found</p>
        <h1 className="display">This patch is still growing.</h1>
        <p className="lede mx-auto mt-6 max-w-lg text-ivory/75">The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.</p>
        <div className="mt-10 flex justify-center gap-3">
          <Button href="/" variant="light">Back to Home</Button>
          <Button href="/what-we-grow" variant="outline-light">Our Produce</Button>
        </div>
      </div>
    </section>
  );
}
