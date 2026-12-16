"use client";

import { useEffect } from "react";
import { wa } from "@/lib/whatsapp";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="flex min-h-[80svh] items-center bg-cream pt-24">
      <div className="container-x text-center">
        <p className="eyebrow mb-6 text-earth">Something went wrong</p>
        <h1 className="h-section text-forest">We couldn&rsquo;t load this page.</h1>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 font-medium text-ivory hover:bg-botanical">Try again</button>
          <a href={wa.general} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-forest/25 px-6 font-medium text-forest">Message us on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
