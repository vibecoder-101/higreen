# Intro videos

Drop the final clips here with these exact names:

| File | Scene |
|---|---|
| intro-sunrise.mp4 | Scene 2 — sunrise over fields |
| seed-growth.mp4 | Scenes 3–4 — seed germination |
| polyhouse.mp4 | Scene 5 — hydroponic polyhouse |
| harvesting.mp4 | Scene 6 — harvesting |
| packing.mp4 | Scene 7 — packing |

The site detects each file at build time (`src/lib/media.ts`). Until a file exists, the poster in
`public/images/video-posters/` is shown, so the site never renders a broken video.

Target: MP4 (H.264), 1920×1080, 24/30 fps, no audio track, ideally ≤ 6 MB each.
Optional lighter mobile encodes can be added via `mobileSrc`.

Stock footage must keep its "Illustrative" / "Our approach" label and must not be presented as the Hi Greens farm.
Check and record each clip's licence in `public/ASSETS.md`.
