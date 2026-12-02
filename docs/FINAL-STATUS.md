# Kicks and Co. — complete final build (portfolio demo)

This project is a **portfolio demo**: no real authentication, no real payments. Everything below was built and exercised in a browser harness at 1440 / 820 / 390 px (clicks, filters, carts, forms, console errors, horizontal overflow, broken images).

## Run it
```
npm install
npm run dev        # http://localhost:3000   (no .env needed)
npm run typecheck && npm run lint && npm run build   # please run these and send me any error text
```

## What this build contains
**Fixes**
- **Shop / category / brand / new-arrivals catalogue grid was collapsing** into a 260px column (letters stacked vertically). Fixed: 4 / 3 / 2 responsive columns. Product cards now use clean transparent cutouts on soft colour tiles (no white boxes, no baked-in checkerboard).
- One navbar everywhere (+ New Arrivals), real cart icon, English-only footer, category hero crop/background/arrow fixed.
- Cart rebuilt (stock caps, flagged lines, totals, persistence); wishlist rebuilt (filters, Move to cart + moved state); checkout validates stock and uses current prices.
- Brand-aware recommendations (same brand first).
**Pages**
- Homepage: Air Max hero (working BUY) · Six ways to move · Point of View · retro Air Max 90 · Break the norm · collections banner · Kicks and Co. Standard · editorial product UI (working carousel, sizes, add to cart) · skate street poster · giant-phone storefront · mobile showcase (onboarding / live feed with category chips / live product detail with sizes, qty, cart).
- Shop: category bento + **flash-sale poster** (a labelled DEMO campaign whose dates always start today and run 21 days) + the filterable catalogue.
- Category: all earlier sections + locker poster (“IMPORTED”) + Jordan block poster.
- Collection: grabber hero, colour spiral, wreath, four editorial posters.
- Brands directory (ten different cards) + ten different brand pages.
- Product pages: gallery with thumbnails, brand-aware recommendations, and the eight campaign posters A–H chosen by brand (Nike → split-screen / Merry Air Max / pop-art, Jordan → red-white diagonal, Adidas → performance + originals, others → boutique / flat-lay).
- New Arrivals page with working carousel.
- **Account (no login needed)**: /account is a demo customer dashboard with sidebar (Home, Orders, Wishlist, Payment methods, Reviews, Settings, Sign out), order cards with Track (timeline) and Buy again, editable demo profile. /account/login and /register show a “Continue as demo customer” button. Admin opens as a demo workspace.

## Honest limits
- **Not photographs.** No image generator is available; every artwork is composed from your real product cutouts plus CSS/SVG, so it is graphic, not photoreal.
- The giant-phone poster shows the storefront and products but **not the workshop crew** from the prompt; the two mobile reference screens are combined into one three-phone showcase.
- Poster copy uses real product names/prices; collab names and invented offers from the prompts were deliberately left out.
- Hero uses Air Max 90 (no “INTRLK Lite” in the catalogue). No logo files for ASICS / Salomon / HOKA (text wordmarks).
- No Google login and no payment provider (demo only; checkout never claims payment).
- `npm run build / lint / typecheck` were not run in my environment (no network). Type-checking was done with stubs only.
- Asset gaps (no Air Max 95 / Chuck 70 Low photos, etc.): see docs/ASSET-AUDIT.md.


---
# FINAL REFINEMENT PASS (typography, sections, heroes, checkout)
- **One font everywhere:** the navbar font (DM Sans, loaded as `OF Sans`, file `public/fonts/DMSans-Variable.woff`) is now the only font. Anton, Archivo Black, Crimson Text, Poppins and every legacy family (IBM Plex Mono, Barlow Condensed, Instrument Serif, Sneakers Max 100, Sentino…) were removed from all stylesheets, the font files were deleted, and all font variables point at it. A browser scan of the rendered text on the shop, brands, Nike, checkout pages reports a single family. Display headings use weight 800 and were scaled down slightly because DM Sans is wider than the old condensed face.
- **Removed from the homepage:** FIND YOUR FIELD / category index (both my version and the legacy one) and THE Kicks and Co. POINT OF VIEW with its stats, plus the unused components/data. (The text still exists on the About page, which you did not ask to change.)
- **Shop:** new dark SNEA / KER campaign hero (real shoes, red shards, imprint pattern, brand mark), portrait 2:3 BREAK / THE NORM poster, category bento, demo flash sale, and the refined catalogue (grid fixed, cutout cards).
- **Brands:** new "TEN LABELS / ONE POINT OF VIEW" section with the ten cards and EXPLORE THE EDIT ↗; the old directory is gone. HOKA reads MOVEMENT / PERFORMANCE / OUTDOOR. The Nike page uses the crimson / grey-grid "JUST DO IT." hero (Blazer Mid high-top); the other nine labels keep their own different heroes.
- **Collections:** the "A STUDY IN STYLE / 004 EDITS" section and its four cards are removed; the four edits stay reachable from a compact link row and each /collections/[slug] page still works.
- **Navbar:** one design, two colour variants. Light-background pages (New Arrivals, Wishlist) use black logo, links, icons and menu button; dark/image heroes use the light variant; pages without a hero sit on a dark band. The bar is not sticky, so it cannot end up over a different background.
- **Checkout:** redesigned (step indicator, two columns, validated fields with clear errors and correct input types, thumbnail order summary, obvious DEMO MODE notice). Still demo-only: no card or bank fields, nothing marked paid, no stock reserved.
- **Mobile:** header now fits at 360 px (Search becomes an icon); 12 pages checked at 360 / 390 / 820 px with no horizontal overflow.

## Honest limits of this pass
- The three image prompts (shop hero, Nike hero, BREAK poster) are implemented as **layered compositions of your real product cutouts + CSS/SVG**, not as generated photographs, and only the visible, non-trademark parts are rendered (e.g. no swoosh logos, athlete portrait inserts are grayscale product-detail crops).
- `npm run build / lint / typecheck` still could not be run in my environment. Please run them and send me any error text.

---
# KICKS AND CO. REBRAND, HOMEPAGE AND SHOP PASS
- **Rebrand to "Kicks and Co."**: 113 files updated (header and footer wordmark, page titles and metadata template, Open Graph/Twitter text, manifest, loader, admin, docs). New logo mark (lime "K" tile, `public/brand/kicks-*.svg`), new favicon (`app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`), PWA icons (`public/icon-192.png`, `icon-512.png`), `app/manifest.ts`, and a new social image (`app/opengraph-image.png`, `app/twitter-image.png`). The old icon files and old logo SVGs were deleted, and package name is `kicks-and-co`.
- Internal identifiers were intentionally NOT renamed (localStorage keys such as `outform-cart`, CSS class prefixes `of-`/`outform-home`) so that carts, wishlists and styles keep working. They are never shown to visitors.
- **Removed from the homepage** (components and markup deleted, not hidden): `of-break`, `of-skate`, the mobile-mockup section (`of-phones`/giant phone), `fresh-rotation`, `modern-rotation-section`, `index-section`, `brand-feature-upgraded`, `campaign-feature`. Their dead CSS rules were removed. The mobile ideas live on as the real responsive layouts (compact header with an icon-only search, 2-column product grids, comfortable tap targets, no horizontal overflow at 360/390 px).
- **New homepage:** hero (working BUY) → editorial category list (hover reveals a pair) → featured pair → campaigns (retro, collections, standard) → latest drops carousel → brand introduction (real counts only) → newsletter → footer.
- **Shop page** now uses the Category Shop glass identity (same chips, search, tiles, pagination) with 7 categories + counts, search ("Search shoes or brands"), sort, and Add to cart on every product. Tested: Running filter, "jordan" and "dunk low" searches, add-to-cart badge update. The ten Nike products you listed are the first ten catalogue items with the exact names and prices; the rest of the catalogue is shown too.
- Honest notes: build/lint/typecheck were not run (no network). The legacy `fresh-rotation` etc. CSS inside `globals.css`/`outform-redesign.css` was left in place (harmless, unused). Product photos are the project's own assets.
