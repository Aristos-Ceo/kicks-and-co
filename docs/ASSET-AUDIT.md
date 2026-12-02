# Asset audit

## What was done
- **115 transparent cutouts** generated from the supplied product/hero photographs (`public/assets/cutouts/`, WebP with alpha). Originals are untouched and still used wherever a flat photo is shown. Generator logic: edge-connected background removal with adaptive tolerance (strict for white/silver shoes, checkerboard-aware), then GrabCut/mask clean-up for the Samba hero.
- `lib/product-colors.json` — dominant colour sampled from each real photo (drives category tile gradients). White/grey shoes get a stable pastel.
- `lib/cutout-sizes.json` — pixel sizes so images render at their true aspect ratio.
- **Procedural textures** (`public/assets/campaign/`): asphalt + bokeh city backdrop, crumpled paper, rock. These stand in for photographs that were not supplied.

## Catalogue image corrections (lib/catalog.ts → `imageCorrections`)
Folders were mapped to models by position, and several folders are not in model order. Visually verified fixes:
| Product | Was | Now |
|---|---|---|
| Nike Dunk Low | blue Air Force 1 | Nike/3 (brown Dunk) |
| Converse Chuck 70 High | pink low-top | Converse/4 (olive Chuck 70 High) |
| Converse Chuck Taylor All Star High / Low | CONS Weapon / black high | Converse/2 (black high) / Converse/3 (pink low) |
| Converse Weapon, Cruise, One Star Pro, CONS AS-1 Pro | mismatched | Converse/1, 7(2), 9, 8(2) (best visual match) |
| Vans Authentic / Classic Slip-On | swapped | swapped back |

## Missing or weak assets (NOT silently replaced)
1. **Nike Air Max 95** — no Air Max 95 photo exists; it still shows the Air Max 90 image.
2. **Converse Chuck 70 Low** — no matching photo; reuses the Chuck 70 High photo.
3. **Jordan Spizike Low** — `Jordan/10.jpg` is 236×192 px and looks like an AJ4; upscaled/soft.
4. **New Balance 991v2 / 327** — folders 9 and 10 show 1000-series shoes.
5. **Nike/1 (Air Force 1 '07)** — 450 px with a baked-in checkerboard in the JPG; its cutout has see-through patches. Re-export a clean PNG to fix.
6. **Homepage hero** — kept the original five images as requested, but two don't match their labels: `Interactive hero/5` (black chunky runner, labelled Salomon XT-6) and `Interactive hero/10` (orange shoe, labelled ASICS Gel-Kayano 14). Genuine XT-6 and Kayano photos exist in `Products/Salomon/1` and `Products/ASICS/1`; swap them in `components/home-hero.tsx` (`heroSlides`) if you prefer.
7. **Campaign photography that does not exist as supplied assets** and is composed from real product cutouts instead: grey knit sneaker on asphalt (uses HOKA/6 over a generated asphalt backdrop), yellow-and-black trail shoe in the footer (closest asset is the yellow HOKA/8), red-black sole-facing running shoe in the loader (uses the Jordan 11), pastel overhead sneaker (HOKA/3). Replace with true photography when available.
8. `Interactive hero/13` has a baked checkerboard and is not used.
