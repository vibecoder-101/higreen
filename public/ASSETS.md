# Asset register

Status: **all photos and video posters are still generated placeholder illustrations.** No video files are present yet.
Stock sites (Pexels/Unsplash/Pixabay/Mixkit) block automated page requests, so assets must come through the official
Pexels API (`npm run fetch:assets`, needs a free key — see README) or be added by hand at the exact paths below.
Every file fetched by the script is recorded with its Pexels URL, photographer and licence in `public/ASSETS-SOURCES.json`.

Stock imagery must never be presented as the Hi Greens farm. Video scenes carry "Illustrative" / "Our approach" labels.

## Supplied by Hi Greens
| Path | Use |
|---|---|
| images/farm/hero-hydroponic-greenhouse.png | Homepage hero + intro finale. Currently a placeholder — drop the supplied generated greenhouse image here (same filename). |
| images/instagram/farm-update-1..6.jpg | Real @higreenfarms photos (square) |
| public/logo/ | Official logo (header/footer currently use a text wordmark) |

## Farm — images/farm/
farm-wide-view.jpg · hydroponic-growing-channels.jpg · leafy-greens-closeup.jpg · farm-harvesting.jpg · vegetable-packing.jpg ·
seedling-trays.jpg · farm-sunrise.jpg · produce-hero.jpg · final-cta.jpg · pathway-home.jpg · about-approach.jpg · order-hero.jpg · contact-hero.jpg

## Business — images/business/
business-hero.jpg · pathway-business.jpg · franchise.jpg

## Process — images/process/
harvest.jpg · deliver.jpg

## Products — images/products/ (4:5 portrait, one unique photo each)
spinach.jpg · green-sorrel.jpg · bok-choy.jpg · italian-basil.jpg · coriander.jpg · lettuce.jpg · red-amaranthus.jpg · purple-cabbage.jpg

## Videos — public/videos/ (MP4 H.264, ≤1920×1080, muted) + posters in images/video-posters/
intro-sunrise.mp4 · seed-growth.mp4 · polyhouse.mp4 · harvesting.mp4 · packing.mp4
A clip is used automatically once its file exists (checked at build time); until then its poster is shown.

## Supplied by Hi Greens (owner-provided, Dec 2026)
Licence/origin to be confirmed by the owner; not stock-fetched.
- images/farm/hero-hydroponic-greenhouse.png — cropped from the owner's hero mockup (photo area only; left side is a blurred mirror under the forest overlay)
- images/farm/pathway-home.jpg — leafy greens basket on kitchen counter
- images/business/pathway-business.jpg — chef with crate of greens
- images/products/{spinach,green-sorrel,bok-choy,italian-basil,coriander,lettuce,red-amaranthus,purple-cabbage}.jpg — 4:5 crops; white-background shots trimmed and padded

## From the owner's 18-image ZIP (Dec 2026)
Files are crops of a labelled contact sheet (~250–580 px); filename labels and white gutters were cut off and images upscaled 2×.
- farm/farm-sunrise.jpg — home farm story
- farm/seedling-closeup.jpg — home image band
- farm/hydroponic-channels.jpg, farm/farm-harvesting.jpg, farm/vegetable-packing.jpg — How We Grow steps (video posters)
- farm/greenhouse-rows.jpg (ZIP "hero-hydroponic-greenhouse") — Our Farming hero
- farm/seedling-trays.jpg — Our Farming section
- farm/farm-wide-view.jpg — About hero
- farm/home-basket.jpg (ZIP "for-your-home") — About page
- business/b2b-supply-chef.jpg (ZIP "for-your-business") — Business B2B section
Not used from the ZIP (higher-resolution supplied versions kept): hero, 8 products. Home pathway cards keep the earlier full-size home/chef photos.

## Upscaling and placeholder removal (Dec 2026)
- All small owner-supplied photos (ZIP crops, mockup crops, contact-sheet tiles) were AI-upscaled 4× with ESRGAN (UpscalerJS esrgan-thick); the hero and home pathway photo 2×. No generated 3D illustrations remain.
- Unlabelled contact-sheet tiles now used: produce-hero (misting greenhouse), final-cta (lettuce with roots), about-approach (water splash), order-hero (packed boxes), contact-hero (polyhouses and palms), leafy-greens-closeup (FAQ; seedlings in channel), instagram/farm-update-1…4.
- brand/og-image.jpg is cropped from the home hero.

## Video
- videos/intro-hi-greens.mp4 — opening film (28 Dec 2026): supplied films "seed to Hi Greens logo" then "polyhouse build" (each 848×478, 10 s), joined with a 0.9 s crossfade, Lanczos to 1280×720 + light unsharp, CRF 19, no audio, faststart. Replaces intro-seed-to-harvest.
- videos/intro-hi-greens-mobile.mp4 — same edit at 848×478, CRF 24, served at ≤767 px.
- video-posters/intro-hi-greens-poster.jpg — frame at 1.2 s.

## Supplied images — round 3 (5-image ZIP)

Supplied by the owner; AI-upscaled (ESRGAN) from the small originals, filenames kept exactly as supplied.

| File | Used in |
| --- | --- |
| farm/01_polyhouse_leafy_greens.jpg | Business & Franchise hero |
| farm/02_leafy_greens_water_system.jpg | About — "Soil-free. Pesticide-free. Carefully managed." |
| farm/03_hydroponic_seedlings.jpg | Our Farming — "Shelter, light and attention." |
| farm/04_chef_fresh_greens.jpg | Business — B2B Supply |
| farm/05_wide_polyhouse_franchise.jpg | Business — Franchise section banner |

## Image quality pass (17 Dec 2026)
- Farm, Instagram and home-pathway photos re-processed from the smallest untouched originals with 4xNomosWebPhoto (Phhofm/models), colour matched to the source. These sources are only 170–1000 px wide: replace with full-resolution photos when available.
- Products reframed to 1:1; white-background shots placed on Soft Ivory.
- Retired: 05_wide_polyhouse_franchise (72 px tall source), order-hero (illegible label), enquiry-lettuce. Restored from the earlier ZIP: business/franchise, farm/seedling-trays, farm/farm-sunrise.

## Full-screen heroes (17 Dec 2026)
- videos/b2b-polyhouse-showcase.mp4 — supplied film, byte-for-byte; -mobile.mp4 is a lighter encode without audio. Background of About, Business and the Home business section.
- Retired: farm-wide-view, greenhouse-rows, home-basket, business/franchise (sources too small for full-screen use).

## Opening animation (31 Dec 2026)
- logo/hi-greens-logo.svg, logo/hi-greens-mark.svg — official logo redrawn as vectors from the client's 1360×850 artwork. Replaces the approximated H mark. Ask the client for the original vector file and compare before print use.
- videos/intro-land-to-logo.mp4, intro-land-to-logo-tall.mp4 — see videos/README.md. The supplied clip carries a Gemini watermark (lower right); in the wide film the Skip button sits over it. Use a clean export if one becomes available.
- images/intro/leaf-1…4.webp — leaves cut out of the same client artwork; soft-1…3.webp are blurred copies for the foreground. shade.webp is the soft leaf shadow on the paper, made from the same leaves.
- No longer used: videos/intro-hi-greens(.mp4, -mobile.mp4), video-posters/intro-hi-greens-poster.jpg.

## Growhouse section (2 Jan 2027)
- models/growhouse/soil-color.webp, soil-normal.webp, sky.png — generated for this site by script; no third-party material.
- images/brand/growhouse.webp — still of the finished 3D building, shown where the live version cannot run.
- The reference clip for this section (WhatsApp, 27 Dec 2026) was used for direction only and is not on the site.
