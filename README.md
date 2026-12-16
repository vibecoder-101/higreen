# Hi Greens — website

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Framer Motion (small UI only) · Lucide · Zod.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

Set `NEXT_PUBLIC_SITE_URL` to the production domain (canonical URLs, sitemap, Open Graph, JSON-LD).

## Where to change things

| What | File |
|---|---|
| Phone, WhatsApp, address, hours, Instagram, map link, (optional) email | `src/config/site.ts` |
| WhatsApp prefilled messages | `src/lib/whatsapp.ts` |
| Products, categories, availability | `src/data/products.ts` |
| FAQs | `src/data/faqs.ts` |
| Intro video paths (availability auto-detected in `src/lib/media.ts`) | `src/data/videos.ts` |
| Image paths + alt text | `src/data/images.ts` |
| Brand colours / fonts | `src/app/globals.css` (`@theme`), `src/app/layout.tsx` |
| Form validation + WhatsApp message format | `src/lib/validation.ts` |

`email` and `mapEmbedUrl` are `null` and not rendered until real values are supplied.

## Cinematic intro

`src/components/intro/CinematicIntro.tsx` — a ~24s GSAP timeline (9 scenes) on the first visit to `/` per browser session.

- An inline script in `<head>` decides before first paint whether to play it (`html[data-intro="play"]`), so return visits and inner pages never flash it.
- Skip button, `Esc` to skip, 45s safety release, auto-release if the component fails to mount.
- `prefers-reduced-motion`: intro is not played.
- Mobile (<768px): media stacks above text instead of split-screen.
- Replay for review: open `/?intro`.
- Videos: real `<video>` elements (muted, playsInline, posters, loading state, error fallback). If the browser refuses autoplay, the film pauses and shows **Explore the farm**. A clip is used automatically once its MP4 exists in `public/videos/`.

The homepage "How we grow" section is a pinned, scroll-scrubbed split-screen video story (media panel glides between halves, footage wipes in, copy swaps sides) on ≥1024px; it becomes a normal stacked sequence on smaller screens and with reduced motion.

## Fetching photos & videos (Pexels API)

Stock sites block scripted page access, so assets are pulled through the official Pexels API:

1. Create a free API key at https://www.pexels.com/api/
2. Add it to the Claude cloud environment **higreen** (environment menu → Edit) as an environment variable named `PEXELS_API_KEY`, or locally: `PEXELS_API_KEY=... npm run fetch:assets`
3. Run `npm run fetch:assets` — it downloads every product, farm, business and process photo plus the five intro videos and their posters to the exact paths the site uses, optimises them, and records source/photographer/licence in `public/ASSETS-SOURCES.json`.
4. Review each pick on pexels.com; pin a different one by setting `id` in `scripts/fetch-assets.mjs` and re-running with `--only=<path>`.

## Assets

All imagery is currently **generated placeholder illustration** — see `public/ASSETS.md` for the replacement brief and licence register. Regenerate placeholders with `npm run generate:placeholders`.

## Content to confirm with the business before launch

- About page story/mission/vision wording (written from the brief; no founder names, dates or certifications were invented).
- Product descriptions and local names; availability is "Ask for availability" everywhere.
- Franchise support descriptions (paraphrased from the six support areas in the brief).
- Verified Google Maps place URL / embed for `/contact`.
