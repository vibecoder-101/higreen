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
| Intro video paths + `available` flags | `src/data/videos.ts` |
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
- Videos: see `public/videos/README.md`. Posters are shown until each clip is marked `available`.

The homepage "How we grow" section is the scroll-driven storytelling (pinned image, clip-path transitions, scrubbed progress line) on ≥1024px; it becomes a normal stacked sequence on smaller screens and with reduced motion.

## Assets

All imagery is currently **generated placeholder illustration** — see `public/ASSETS.md` for the replacement brief and licence register. Regenerate placeholders with `npm run generate:placeholders`.

## Content to confirm with the business before launch

- About page story/mission/vision wording (written from the brief; no founder names, dates or certifications were invented).
- Product descriptions and local names; availability is "Ask for availability" everywhere.
- Franchise support descriptions (paraphrased from the six support areas in the brief).
- Verified Google Maps place URL / embed for `/contact`.
