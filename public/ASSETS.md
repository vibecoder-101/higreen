# Asset register

**Every image currently in `public/images/` is a generated placeholder illustration** (made by
`scripts/generate-placeholders.mjs`). None is a photograph and none depicts the Hi Greens farm.
Replace each file with a licensed photograph **at the same path and similar aspect ratio** — no code
changes are needed. Alt text lives in `src/data/images.ts` and `src/data/products.ts`; update it if the new photo differs.

Record source and licence for every replacement in the table below before going live.

| Path | Used on | Ratio | Brief | Source URL | Licence | Checked by / date |
|---|---|---|---|---|---|---|
| farm/hero-greenhouse.jpg | Home hero, intro finale | 16:9 wide | Hydroponic greenhouse rows, warm light | | | |
| farm/produce-hero.jpg | What We Grow hero | 16:9 | Leafy greens in channels | | | |
| farm/story-rajahmundry.jpg | Home farm story | 5:6 / 16:11 | Farmland/polyhouses at sunrise (ideally the real farm) | | | |
| farm/final-cta.jpg | Final CTA (all pages) | 16:9 | Greenhouse rows, evening light | | | |
| farm/pathway-home.jpg | "For Your Home" card | 4:5 portrait | Bowl of greens, kitchen | | | |
| farm/pathway-business.jpg | "For Your Business" card | 4:5 portrait | Crates of produce, restaurant/store | | | |
| farm/about-hero.jpg | About hero | 16:9 | Dawn over farm | | | |
| farm/about-approach.jpg | About — approach | 4:5 | Hydroponic channel row | | | |
| farm/about-community.jpg | About — local | 4:5 | Packed greens in crates | | | |
| farm/hydroponics-hero.jpg | Why Hydroponics hero | 16:9 | Plant lifted showing roots | | | |
| farm/hydro-environment.jpg | Why Hydroponics — environment | 4:5 | Polyhouse interior | | | |
| farm/order-hero.jpg | How To Order hero | 16:9 | Greens in kitchen | | | |
| farm/business-hero.jpg | Business hero | 16:9 | Bulk produce crates | | | |
| farm/franchise.jpg | Franchise band | 21:9 | Polyhouses across land | | | |
| farm/faq-hero.jpg | FAQ hero | 16:9 | Leaf close-up | | | |
| farm/contact-hero.jpg | Contact hero | 16:9 | Farm at evening | | | |
| process/grow.jpg, harvest.jpg, deliver.jpg | Home "How we grow" | 4:5 / 4:3 | Seedlings · harvest · packed crates | | | |
| products/*.jpg (8) | Product cards | 4:5 portrait | One distinct photo per product | | | |
| video-posters/*.jpg (5) | Intro scenes | 16:9 | First frame of each final clip | | | |
| instagram/farm-update-1..6.jpg | Home "Follow the Freshness" | 1:1 | Real photos from @higreenfarms | Hi Greens | Own | |
| brand/og-image.jpg | Social share card | 1200×630 | Update once official logo is supplied | | | |

Logo: `public/logo/` is empty. The header/footer use a temporary text wordmark
(`src/components/shared/Wordmark.tsx`). Swap in the official logo there — do not redraw it.
