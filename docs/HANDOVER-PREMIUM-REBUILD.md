# Kicks and Co. premium rebuild — handover

## Verification status (read first)
The build environment had **no network access**, so `npm install`, `next build`, `next dev` and `eslint` were **not run**. What *was* verified:
- Every new/changed page component was bundled with esbuild (stubs for `next/*`, `motion`, `lucide`, server actions) and driven in real Chromium via Playwright at 1440 / 820 / 390 px: no console errors, no horizontal overflow, zero broken images, interactions exercised (hero switching, filters, pagination, add-to-cart UI, admin create/validate/delete/status/persistence, loader timing, session replay guard).
- A TypeScript pass over the whole project with loose stubs for third-party types found and fixed two genuine errors. Strict type-checking against the real `next`/`react` types still needs to happen on your machine.
**Please run `npm install && npm run typecheck && npm run lint && npm run build` first and send me any output.**

## What changed
| Area | Where | Notes |
|---|---|---|
| Design system | `app/outform-campaign.css` (loaded last), `public/fonts` | Fonts that were referenced but never shipped are replaced with bundled OFL fonts; legacy heading tracking normalised. |
| Loading screen | `components/intro-loader.tsx`, `app/layout.tsx` | White, 3000 ms exactly + 450 ms fade, once per session, reduced-motion safe, no flash on reload. Route-level loader (`route-loading-screen.tsx`) is now a slim line so navigation never replays the ad. |
| Homepage hero | `components/home-hero.tsx` (+`storefront.tsx`) | All five sneakers always visible at full size; selected pair lifts, feature view + copy/theme follow. Dedicated tablet/mobile composition. |
| Category pages | `components/campaign/category-*.tsx`, `marine-infographic`, `cyan-landing`, `vertical-band`, `split-promo`; routes `/categories`, `/categories/[slug]` | 3.1 hero + shop (2-row cards, dots, chevron, search, chips, working Add to cart), 3.2 infographic, 3.3 cyan retail landing with working size/price(2 handles)/colour/brand/sort filters + 12-up grid + pagination, 3.4 colour band, 3.5 split promo. English copy, ₦ prices (no Russian). |
| Collections | `grabber-hero`, `colour-spiral`, `radial-wreath`; `collection-experience.tsx`, `/collections` | Claw-grabber hero (4.2/4.4), STEP INTO COLOR (4.1), 24-shoe wreath (4.3). "PRO-DIRECT SELECT" is shown as "KICKS AND CO. SELECT". |
| Brand pages | `brand-hero`, `magazine-cover`, `split-promo`; `brand-experience.tsx` | 5.1 technical poster is parameterised: Nike shows AIR MAX, every other label shows its own name/products (no cross-brand content). 5.2 and 5.3 use only that brand's products. |
| Product pages | `campaign/product-campaign.tsx`, `product-detail.tsx` | 6.1 poster = real gallery with 4 views + thumbnails; 6.4 related rows, 6.2 colourway diagonal, 6.3 plinth band. Size, colour, quantity, Add to bag, wishlist, stock, delivery info untouched. |
| Footer | `components/site-chrome.tsx` | Promo band + functional footer (all links, newsletter form, category icons). Social icons appear only if `NEXT_PUBLIC_*_URL` is set. Decorative Arabic line is `aria-hidden`; site stays English. |
| Admin | `components/admin-demo/*`, `lib/admin-demo.ts`, `app/admin-demo.css`, `app/admin/layout.tsx`, `middleware.ts` | See below. |
| Catalogue | `lib/catalog.ts` | Image corrections only (see `ASSET-AUDIT.md`). Prices, names, ids, slugs unchanged. |

## Admin
- **Without Supabase** (default local run): `/admin` opens a full demo workspace — overview with KPIs/charts/alerts, products (search, brand/category/status/stock filters, sort, pagination, add/edit with validation, delete confirm), orders (filters, detail, status controls, timeline), customers, inventory (inline stock editing, restock), categories/brands/collections CRUD, promotions + homepage features, journal, newsletter (add/remove/CSV export), messages, settings. Collapsible sidebar, mobile drawer, tables become cards on phones.
- Data is **demonstration data** seeded from the local catalogue and saved in the browser's `localStorage` only. A banner says so; *Settings → Reset demo data* restores it. Nothing is written to a server.
- **With Supabase configured**: behaviour is unchanged — `middleware.ts` enforces login + `admin` role and the original Supabase-backed screens render. The new demo UI is not shown then. (Only the no-Supabase redirect to login was removed.)
- No authentication was implemented, as requested.

## Limitations
- No AI image generation was available: photographic posters are re-created with real product cutouts, CSS/SVG and generated textures. Several shots (asphalt close-up, sole-facing shoe, true yellow/black trail shoe, overhead pastel shoe) need real photography to match the briefs literally.
- Product-page tagline "JUST DO IT" is used for Nike only; other brands get "FIND YOUR NEXT FORM".
- Category rating bars in the split promo are an editorial fit guide (labelled as such), not reviews.
- Some shoes are shown from the side where the brief imagines top views.
- Lint was not run; unused imports were removed by hand in edited files.
