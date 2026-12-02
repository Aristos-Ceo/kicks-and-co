# Kicks and Co. — Reference-pack implementation

## Source pack reviewed
The implementation was planned against the 11 images in the user's `sneaker design.zip` (uploaded 16 November 2026), including:
- Desktop sneaker storefront / editorial campaign layout (`c96c8e08751129fbf3a6704a68eaee99.webp`)
- Product and collection storefront layout (`original-74682d5b3989c6d160fec4206306a13e.webp`)
- Mobile shopping, product-detail and catalogue screens (`8ffb5a6af28eba0876af760906900448.jpg`, `6c622a358d492d82b8fc0a7ca48f071c.jpg`, `0763aa61a62792fcc7946fa3978a79da.jpg`, `586a4a6761813a2775bffaf4b68f1ab2.jpg`, `b07d8e0e6c2aa5281a29361ea6ac6a62.jpg`, `b9c8787211d7a5a1aa97bf4eb22f7bde.jpg`)
- Account creation and product-detail references (`page for app & website _ Daily UI Challenge 001 - Rohan Karmakar Sign up.jpg`, `0617405e0a71f5dd284a4cb4281e8e1e.jpg`)
- Promotional campaign composition (`Search Projects __ Photos, videos, logos, illustrations and branding.jpg`)

The reference pack is treated as visual direction, not as a source of website assets or copied source code. Kicks and Co. uses its own supplied product and campaign assets.

## Implemented in this patch

### Shared visual system
- Re-established the intended type pairing: Barlow Condensed display, DM Sans interface/body, Bodoni Moda editorial accent, IBM Plex Mono labels.
- Standardised the product image surface, card spacing, product metadata, wish control and quick-size interaction.
- Kept the light/neutral foundation with navy, electric-blue and restrained campaign contrast; no site-wide dark theme.
- Retained the frosted-glass header and existing five-sneaker interactive homepage hero.

### Desktop and mobile navigation
- Added a compact five-destination mobile dock: Home, Shop, Search, Saved and Bag.
- Cart and wishlist counts update through the existing `outform:store-updated` event.
- Existing expanded mobile menu remains available from the menu control.

### Product detail
- Rebalanced the desktop page around a large single-view product gallery and a clear purchase column.
- Refined size selection, add-to-bag/save actions, delivery/returns notes and product details.
- Preserved the single product image treatment (no invented extra angles).
- Kept the mobile sticky add-to-bag bar above the mobile navigation dock.

### Account screens
- Login, registration and password recovery now use a split editorial campaign / form composition on desktop.
- Mobile reflows to a compact campaign panel followed by the form.
- Existing server actions, validation and show/hide password behavior are preserved.

### Shopping and editorial routes
- Refined cart and checkout surfaces, product rows, summary panel and responsive stacking.
- Rounded and unified brand, collection and journal image cards.
- Kept existing route structure, catalogue records, Supabase integration, checkout demo disclosure and admin routes.

## Reference-to-route map
| Reference pattern | Kicks and Co. implementation |
|---|---|
| Desktop editorial sneaker campaign | Homepage hero, `/shop`, category and brand mastheads |
| Product grid and catalogue discovery | `/shop`, `/new-arrivals`, `/search`, category and collection pages |
| Mobile app bottom navigation | Shared mobile navigation dock on storefront routes |
| Product image + details + size selection | `/products/[slug]` |
| Account creation / sign-in split screen | `/account/login`, `/account/register`, `/account/forgot-password` |
| Campaign / collection imagery | Homepage editorial, brand, collection and journal cards |

## Important implementation boundary
The reference pack contains a mixture of desktop web layouts, mobile app screens, a product-detail example and a sign-up visual. These are not one single design system. The implementation combines their useful layout patterns into one consistent Kicks and Co. system rather than reproducing unrelated brand marks, products, text, or the purple astronaut artwork.

## QA status
- TypeScript: passed with `npm run typecheck` after these changes.
- ESLint: not verified; the current extracted dependency tree cannot resolve `eslint-config-next/core-web-vitals` from `eslint.config.mjs` and its executable permission is unavailable.
- Production build: attempted, but Next.js attempted to download its Linux SWC binary and the environment had no registry network access. Build status is therefore unverified, not passed.
- Browser visual QA at 1440px / 1024px / 768px / 390px / 360px: not performed in this environment.
- Live Supabase authentication, RLS and admin flows: not exercised.
