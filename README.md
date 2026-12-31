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
| Intro and business video paths | `src/data/videos.ts` |
| Image paths + alt text | `src/data/images.ts` |
| Brand colours / fonts | `src/app/globals.css` (`@theme`), `src/app/layout.tsx` |
| Form validation + WhatsApp message format | `src/lib/validation.ts` |

`email` and `mapEmbedUrl` are `null` and not rendered until real values are supplied.

## Opening animation

- `src/components/intro/CinematicIntro.tsx`: a 3.6 s film (sun on soil → seedlings grow from the land → the client's logo rises with them → light floods to the brand's paper colour), then the page takes over from the film's last frame: name and tagline arrive and the logo flies into the navbar while the page is unveiled (2.7 s). Plays on the first visit to `/` per browser session. Skip button and `Esc`. Not played with `prefers-reduced-motion`. Replay with `/?intro`.
- The film's paths and the logo's exact position in its last frame are in `src/data/videos.ts` (`introFilm`); if the film is re-cut, update `mark` there. If the film cannot play (autoplay refused, missing, no progress for 3 s), the logo grows from a drop of water instead, drawn in code (`intro/markMotion.ts`).
- The logo is one set of vectors, `src/components/shared/logoPaths.ts`, used by the navbar, footer and intro (`shared/Wordmark.tsx`). Standalone files: `public/logo/`.
- The business film (`public/videos/b2b-polyhouse-showcase.mp4`) is the moving background of About, Business and the Home business section (`shared/FilmLayer`).
- Scroll animation is GSAP only (`shared/Reveal`, `shared/ImageReveal`, `shared/PageHero`, `storytelling/HowWeGrow`). Reveals play once, nothing is pinned, and phones get simple fades. Framer Motion is used only for the mobile menu and FAQ accordion.

## Fetching photos & videos (Pexels API)

Stock sites block scripted page access, so assets are pulled through the official Pexels API:

1. Create a free API key at https://www.pexels.com/api/
2. Add it to the Claude cloud environment **higreen** (environment menu → Edit) as an environment variable named `PEXELS_API_KEY`, or locally: `PEXELS_API_KEY=... npm run fetch:assets`
3. Run `npm run fetch:assets` — it downloads every product, farm, business and process photo plus the five intro videos and their posters to the exact paths the site uses, optimises them, and records source/photographer/licence in `public/ASSETS-SOURCES.json`.
4. Review each pick on pexels.com; pin a different one by setting `id` in `scripts/fetch-assets.mjs` and re-running with `--only=<path>`.

## Assets

All imagery is supplied by Hi Greens (small source files were AI-upscaled; see the register) — see `public/ASSETS.md` for the register.

## Content to confirm with the business before launch

- About page story/mission/vision wording (written from the brief; no founder names, dates or certifications were invented).
- Product descriptions and local names; availability is "Ask for availability" everywhere.
- Franchise support descriptions (paraphrased from the six support areas in the brief).
- Verified Google Maps place URL / embed for `/contact`.
