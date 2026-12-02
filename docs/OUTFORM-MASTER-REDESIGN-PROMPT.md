# KICKS AND CO. — MASTER REDESIGN, RECONSTRUCTION & REPLACEMENT DELIVERY PROMPT

## ROLE

Act as a principal digital product designer, senior ecommerce UX architect, sneaker-culture art director, typography specialist, motion designer, responsive frontend engineer, accessibility specialist, and senior Next.js/React/TypeScript full-stack developer. You are responsible for both design quality and implementation quality. Do not merely describe improvements: inspect the supplied project, make the changes in the actual codebase, verify them, and deliver a usable replacement package.

## 0. NON-NEGOTIABLE DELIVERY INSTRUCTION

The deliverable must be a **replaceable implementation**, not a design proposal, a mockup, a list of suggestions, or a small cosmetic overlay that leaves the requested problems unchanged.

1. Use the latest supplied `Kicks and Co.-Complete-Edition (3).zip` as the source of truth, together with `Pasted text(3).txt` and the current conversation instructions.
2. Inspect the complete project before editing: routes, components, CSS, catalogue data, product images, fonts, database integration, authentication, cart, checkout, wishlist, admin, and existing interactions.
3. Preserve the existing Kicks and Co. project and its data model. Do not replace it with a generic starter template. Do not borrow BITE RIOT source code, assets, branding, or configuration. The BITE RIOT website is a visual reference for interaction quality and spacious ecommerce composition only.
4. Make actual source changes. A new ZIP that contains unchanged files, documentation only, or a renamed previous patch is not an acceptable result.
5. Prefer a **complete replaceable project ZIP** containing the working project source and required public assets, excluding only reproducible dependencies/build caches and secrets. If delivery constraints require an overlay patch instead, label it unmistakably as an overlay, include every changed/new file, and provide a manifest and exact installation/rollback steps. Never describe an overlay as a full replacement.
6. Before delivery, compare the final output against every requirement in this prompt. Include a requirement-by-requirement coverage matrix, list any blocked items, and state which tests actually passed. Never claim visual/browser/build verification that was not performed.
7. The user expects visible differences. Do not return a package unless the homepage, loader, shop, category page, typography, and global navigation have been materially changed as specified below.

## 1. PRIORITY AND CONFLICT RESOLUTION

Apply these rules when earlier source instructions conflict with the user's latest explicit instructions:

- The primary navigation contains exactly: **HOME, SHOP, CATEGORIES, BRANDS, COLLECTIONS**. Keep the same global navigation component, labels, spacing, behaviour, and responsive treatment across every public route. No route may introduce a different public navbar.
- Remove the ticker reading `THE NEXT ROTATION STARTS HERE. LAGOS · EVERYWHERE CURATED SNEAKERS / 001` from every page.
- Do not place COLLABORATIONS or JOURNAL in the primary navigation or promote them as major homepage destinations. Do not build them at the expense of the five requested primary destinations. Existing routes may remain accessible where needed for compatibility, but should not be prominent or create inconsistent navigation.
- The newsletter belongs compactly in the footer. Remove the oversized homepage `JOIN THE MOVEMENT / 007` and `STAY IN THE ROTATION` feature block. Do not duplicate newsletter sign-up sections.
- **SHOP HAS NO PERMANENT LEFT SIDEBAR.** This latest instruction overrides the older brief requesting a desktop sidebar. Use a full-width shop layout with compact category chips and an accessible filter drawer/popover. Do not reserve 260–300px for a filter column.
- Display all 100 products in the catalogue experience. Do not use a `Show More` button, an arbitrary 12-item initial limit, or hidden products that require the visitor to discover a load-more control. Use a performant complete catalogue layout, optionally with real pagination only if every product remains directly discoverable and the user can understand the total. Preferred behaviour: render the full 100-product catalogue with client-side filtering/sorting and appropriate performance optimisation.
- Preserve the **original five-interactive-sneaker homepage hero**. Do not replace it with the three-card shop concept or a static banner.
- Restore the **original three-floating-sneaker loading screen**. Add the progress bar without replacing the three sneaker artwork/composition.
- Use the original display font direction for all large editorial headings and the newer product-label font direction for the nine sneaker names and numbered product labels. Never mix these roles accidentally.
- Rework/remove oversized, repetitive, poorly spaced old section headings where they weaken hierarchy. Retain the intended content and section identity, but redesign the composition rather than blindly deleting meaningful content.

## 2. SOURCE PROJECT AND FUNCTIONAL PRESERVATION

The supplied project is an existing Next.js App Router ecommerce application with React, TypeScript, Tailwind, Motion/GSAP where present, Supabase, catalogue data, and existing commerce/account/admin routes.

Preserve and improve, do not casually remove:
- All 100 catalogue products and their actual records.
- Ten brands: Nike, adidas, Jordan, New Balance, ASICS, Puma, Salomon, Converse, Vans, HOKA.
- Six existing category records and their valid product relationships.
- Four collections: The Daily Rotation, Court Culture, Off The Grid, The Classics.
- Product detail pages, product selection, sizes, cart, checkout, order confirmation, wishlist, search, authentication, account, order history, addresses, size guide, contact/help/legal pages, admin dashboard, product/inventory/order/customer management.
- Supabase schema, server-side checks, RLS, authentication and storage integration.
- Existing safe demo behaviour. Do not add real payment processing, fake successful payments, fake inventory, or unapproved external integrations.

Do not invent product attributes, prices, stock levels, reviews, discounts, material specifications, delivery promises, or business metrics. Bind every product price/name/size/availability to actual project data.

## 3. KICKS AND CO. ART DIRECTION

Create a premium, contemporary sneaker-culture destination: editorial, fashion-aware, energetic, confident, image-led, spacious, and technically polished. Avoid generic AI-store layouts, generic gradients, excessive glass effects, random pastel palettes, and over-rounded template cards.

### Colour
- Primary surfaces: clean white, paper white, pale cool grey, light silver, restrained graphite.
- Accent colours come from the actual sneaker or campaign artwork: cobalt/electric blue, crimson/burgundy, silver/graphite, volt/lime, orange/warm red, and other product-derived hues.
- Keep shopping surfaces calm and highly readable. Let campaign/editorial areas carry more colour.
- Use gradients only when they represent product lighting, a colourway environment, or an intentional visual transition.
- Ensure sufficient contrast for text, controls, and focus states.

### Global design language
- Create a coherent chamfered-frame system: single-corner cuts, double-corner cuts, selective opposing-corner cuts, fine borders, subtle shadows, layered imagery, and occasional restrained frosted-glass surfaces.
- Use chamfers consistently on product frames, editorial panels, campaign images, collection and category cards. Do not make every surface a generic rounded rectangle.
- Buttons, filter chips, selectors and price pills may use rounded/pill forms where appropriate.
- Define shared tokens for max width, page gutters, section spacing, card gaps, image ratios, border widths, chamfers, shadows, typography and breakpoints.
- Correct narrow content containers. Major editorial/shop sections must use the available width; avoid skinny text columns and cramped product cards.

## 4. TYPOGRAPHY — TWO DISTINCT ROLES

Use two principal font families only, unless a real design need requires otherwise.

### Display / headline family
- Preserve and use the **old/original Kicks and Co. display font direction** for every major heading, hero headline, editorial title, section title, oversized metric, campaign headline, and large page masthead.
- Preferred licensing research: Sneakers Max 100 by Positype (MyFonts) or Sneaker Sports Font by Ovoz Digital (Envato Elements).
- Do not silently replace this role with the product-label font.

### Product / interface family
- Preserve the newer font used for the nine sneaker selector labels: Air Max 90, Samba OG, Air Jordan 4 Retro, 9060, GEL-KAYANO 14, Speedcat OG, XT-6, Chuck 70 High, Clifton 10. Apply it to product names, brand labels, numbered sneaker labels, product metadata, navigation, interface text, body copy, prices and forms as appropriate.
- Sentino (Envato Elements) is the preferred supporting sans-serif candidate.

### Font implementation rules
- Inspect the actual project fonts and determine which existing font corresponds to each role before changing declarations.
- Do not claim a commercial font is installed if its licensed WOFF2 is absent. Do not fabricate font files or use an unlicensed copy.
- If required font files are not supplied, preserve the closest existing local font and create explicit `@font-face` integration points with documented filenames and fallbacks. Do not make the whole design silently fall back to a different Google font.
- Use fluid type sizes and deliberate line breaks. No heading/wordmark overlap, clipped descenders, overflowing headings, awkward wraps, or excessive tracking.

## 5. GLOBAL NAVIGATION AND SITE CHROME

- Study the homepage's original navbar and make it the single shared navbar on every public page.
- Use a refined glassmorphism treatment: translucent light surface, subtle backdrop blur, fine border, restrained shadow, legible text, and clear active state. Glass must not reduce contrast or obscure page content.
- Keep logo, spacing, menu labels, search/cart/account affordances and responsive menu behaviour consistent across routes.
- Primary links exactly: HOME, SHOP, CATEGORIES, BRANDS, COLLECTIONS.
- Ensure sticky/fixed navigation does not overlap hero content, product controls, or mobile safe areas.
- Use a compact consistent footer on all public pages. Put newsletter subscription in the footer, with shop, category, brand, collection, support, account and legal links. Do not include an oversized newsletter feature block in the homepage body.

## 6. LOADING SCREEN — RESTORE THE ORIGINAL THREE FLOATING SNEAKERS

Restore the user's previously prepared loader; inspect the source project for the original artwork/assets and composition before editing.

Required result:
- Pure white or clean paper-white background.
- Preserve the original composition with **three hovering/floating sneakers** (central hero sneaker plus two surrounding sneakers), not one generic sneaker and not a spinner.
- Preserve genuine supplied sneaker images and their original appearance.
- Gentle independent levitation, subtle realistic soft shadows, carefully timed movement.
- Kicks and Co. wordmark in its own dedicated non-overlapping area. The wordmark must never collide with, sit on top of, or be obscured by the sneakers at any supported viewport.
- Add a refined horizontal loading/progress bar with a clear fill animation and restrained percentage/progress treatment if supported by the existing implementation.
- Provide a skip-intro action that is keyboard and touch accessible.
- Smooth fade/scale transition into the actual page.
- Approximately three to five seconds maximum; do not hold up shopping after content is ready.
- Do not replay unnecessarily on every route transition. Respect reduced-motion settings and avoid flashes of dark/blue backgrounds, homepage content flashes, flicker, or repeat loops.
- Test at mobile and desktop sizes, including the wordmark/sneaker spacing.

## 7. HOMEPAGE — PRESERVE AND IMPROVE THE FIVE-SELECTOR HERO

The original homepage hero must still have **five interactive sneaker choices**. This is essential and must not be replaced by the shop's three-card layout.

### Five-way interactive hero
- Keep the five original selectable sneaker options and their existing product mappings/images wherever available.
- Main sneaker is oversized and visually dominant.
- Show strong editorial heading, short supporting copy, index, brand, actual product name, actual price and a clear product CTA.
- Each selector must be touch-friendly and keyboard accessible, with visible active state.
- Selecting any of the five options updates the main image, colourway/background treatment, accent lighting, product name, brand, index, supporting copy, actual price, CTA destination and active selector together.
- Product-derived colours change with the selected sneaker; do not use unrelated backgrounds.
- Use a smooth crossfade/slide and restrained movement. Do not let text or selector labels overlap the shoe or one another.
- Keep the hero's original identity and structure while improving hierarchy, spacing, product scale, legibility and responsive behaviour.

The original five product labels include Jordan Air Jordan 4 Retro, adidas Samba OG, Puma Speedcat OG, Salomon XT-6 and ASICS GEL-KAYANO 14. Preserve exact data mappings from the source project; do not invent prices or destinations.

### Section: Fresh for the Rotation
Use the copy:

**FRESH FOR THE ROTATION.**

“Nine distinct silhouettes. Nine different expressions of movement. Explore the forms shaping the current rotation.”

CTA: **VIEW NEW ARRIVALS**.

Create a large central product presentation, not a cramped nine-card grid:
- One large floating sneaker cutout with realistic shadow and controlled lighting.
- Nine numbered selectors around or below the central shoe.
- The nine models, in order:
  01 Air Max 90 — Nike
  02 Samba OG — adidas
  03 Air Jordan 4 Retro — Jordan
  04 9060 — New Balance
  05 GEL-KAYANO 14 — ASICS
  06 Speedcat OG — Puma
  07 XT-6 — Salomon
  08 Chuck 70 High — Converse
  09 Clifton 10 — HOKA
- Use the newer product-label font for these nine labels.
- Selecting a model updates image, background/accent colour, brand, product name, index, short rotation note, actual price and destination.
- Automatic rotation may advance every two seconds, but pause on hover/focus and stop auto-advance when the user interacts. Provide manual controls and reduced-motion support.
- On mobile retain a large central shoe and use a touch-friendly horizontal or two-row selector. Never reduce the sneaker to an insignificant thumbnail.

### Section: The Current Edit
Use:
- `THE CURRENT EDIT`
- `MORE FORMS. MORE POINTS. OF VIEW.`
- “A considered edit spanning court heritage, technical running, terrace classics and everyday icons.”

Build a broad editorial composition with large imagery, a clear copy panel, strong hierarchy, fine graphic detail and a clear route to shop. No tiny narrow side panel.

### Section: Kicks and Co. / The Modern Rotation
Feature actual catalogue products:
- Nike Air Max 90
- adidas Samba OG
- Jordan Air Jordan 4 Retro

Create three large cards with a product-derived coloured upper stage (about 60%) and white information panel (about 40%). The sneaker overlaps the stage/panel boundary. Include brand, condensed product title, short accurate description, actual price, Add to Cart and product-detail link. Use three distinct considered colour treatments (violet, warm infrared/coral, deep teal are acceptable if they harmonise with the actual products). Add subtle lift/shadow hover and accessible carousel controls if carousel behaviour is used. Do not copy sample prices from visual references.

### Product Anatomy / Design Detail
Create a high-quality studio product study: large three-quarter sneaker, white/neutral background, realistic shadow, six numbered circular callouts with fine leader lines. Callouts may describe upper, lacing, silhouette, stitching, interior/insole and outsole. Only state factual material/technology details supported by the product data or supplied source.

### The Kicks and Co. Point of View
Retain and redesign the metrics as a designed editorial graphic, not three plain numbers:
- 10 — SELECTED LABELS / GLOBAL NAMES · ONE ROTATION
- 100 — CURATED SILHOUETTES / BUILT TO BE DISCOVERED
- 06 — WAYS TO MOVE / ONE CULTURE · MANY ROUTES

Use orbital geometry, layered forms, product imagery, intentional colour and excellent alignment. Retain copy: “From the everyday to the unexpected, Kicks and Co. brings different worlds of sneaker culture into one considered rotation.” Remove the amateur-looking layout and redundant oversized headings.

### Collections
Use an asymmetric image-led gallery for:
- The Daily Rotation
- Court Culture
- Off The Grid
- The Classics

Each needs a real image, distinct proportion, short story, number, clear action and responsive layout.

### Brand directory
Show all ten brands using existing images and asymmetric image-led frames. Include brand name, index and destination. Avoid empty text-only tiles.

### Category discovery
Create four substantial image-led category panels:
- 01 Everyday — THE DAILY UNIFORM.
- 02 Performance — MADE TO MOVE.
- 03 Heritage — COURT CULTURE.
- 04 Exploration — OFF THE GRID.

Use the existing correct category images and links. Each panel includes short copy, index and navigation cue.

### Homepage footer
Compact footer only. Put newsletter subscription here. Remove the separate oversized `JOIN THE MOVEMENT / 007` section. Keep useful brand, shopping, support, account and legal links.

## 8. SHOP PAGE — FULL-WIDTH, PREMIUM, INTERACTIVE, ALL 100 PRODUCTS

The current shop is a priority redesign. It must feel as carefully art-directed as the homepage, not like a plain grid with narrow cards.

### Layout
- Remove the permanent left filter sidebar entirely.
- Use the full available content width and generous but efficient page gutters.
- Large shop hero with editorial heading in the original display font, strong sneaker imagery, product index/metadata and clear discovery action.
- The shop hero must be more interactive and visually distinctive than the current boring layout. Use a considered product selector/feature stage or an editorial three-product card carousel inspired by the user's supplied references.
- Include a horizontal category-selection row directly below/within the hero: ALL, EVERYDAY, PERFORMANCE, HERITAGE, EXPLORATION, plus only valid source categories. Buttons must work and clearly show the active selection.
- Add a clean toolbar for search, sort, filter drawer trigger and result count. No sidebar.
- Display all 100 products; no `SHOW MORE` button and no artificial 12-product cap.
- Product cards must be wide enough to show large sneakers and readable copy. On wide desktop use three substantial columns (four only if the actual viewport and card width still preserve generous product imagery); on mobile use two columns when viable and one only at very narrow widths.
- Use consistent large image stages, chamfered image frames, product-derived surface accents, clear brand, product title, actual price, wishlist control and quick-add control.
- Make the product imagery the dominant element. Avoid cramped text, tiny buttons and narrow card proportions.

### Shop hero visual direction A — editorial product feature
Use the supplied concept as art direction, not literal copy or fabricated products:
- One prominent feature card occupying roughly one-third of the hero composition, with a deep violet or product-derived colour stage and a large realistic 3D/product sneaker render in three-quarter perspective.
- A small 360-degree icon may be shown only as a decorative visual cue unless a real 360 viewer exists; never imply a functional 360 viewer without a model/sequence.
- Price, product name, concise description, pagination/variant controls and prominent add-to-cart.
- On the remaining area, three smaller product cards on harmonious pastel/product-derived stages, each with sneaker image, price, View details and add action.
- Search and heart/wishlist affordances in the shared navbar or shop toolbar.
- Subtle texture, geometric accents, soft gradients and shadows; ample whitespace and clear hierarchy.

### Shop hero visual direction B — three centered product cards
Create a refined three-card feature composition on a soft desaturated radial-light background:
- Three vertically oriented chamfered cards, each with a coloured upper image stage (about 60%) and white information panel (about 40%).
- Three coordinated accent colours such as vibrant magenta, warm infrared red and deep teal, adjusted to suit the actual featured product images.
- Small uppercase colour/product label, brand mark, large photorealistic sneaker at a 3/4 angle, shoe overlaps the image/content boundary, realistic soft cast shadow.
- White content area with uppercase brand, large condensed product name, short accurate description, price pill and prominent `ADD TO CART` pill in the card's accent colour.
- Generous padding, consistent gutters, fine divider, soft inner and drop shadows.
- Hover lift around 8–12px on desktop, increased shadow and darker CTA. On touch devices use pressed/selected feedback instead.
- Three accessible pagination dots or arrows if the feature is a carousel. Controls must actually work.

Do not force both concepts into a cluttered layout. Combine them into one coherent, responsive hero system: a prominent feature product plus three coordinated secondary cards on wide screens, adapting to a clean swipeable/stacked composition on mobile.

### Category controls and filters
- Category selection buttons must work and filter the catalogue using actual category relationships.
- Filter controls open an accessible full-width drawer/popover, not a permanent sidebar. Include brand, category, size, price range and availability only where supported by source data.
- Show active filter count/chips, reset, apply/close and result count.
- Sorting: relevant real options such as featured, price low-high, price high-low, name; only claim newest if the source contains reliable created/arrival metadata.
- Search should work across product name, brand and supported metadata.
- Ensure wishlist, quick add, size selection and product links work.
- The count must reconcile with the actual 100 records; no missing or duplicate product entries.

## 9. CATEGORIES PAGE — EXPAND TO HOMEPAGE QUALITY

The current category page is too short. Rebuild it as a substantial destination with a premium hero and multiple meaningful design sections. It must have the same quality, width, spacing, image quality, typography and component polish as the homepage.

Include:
- A strong full-width editorial hero with original display font, category story, image/campaign treatment and clear navigation.
- Four large category feature panels: Everyday, Performance, Heritage, Exploration, with genuine category images and product counts derived from data.
- Distinct category storytelling and visual treatments; avoid repeating the same card four times.
- A featured product edit for each category using real catalogue relationships.
- A clear category selector/filter row and working category routes.
- An editorial comparison/discovery section explaining the different sneaker contexts without inventing technical claims.
- A final discovery/collection CTA.
- Enough content and design depth that the page does not end abruptly after a small grid.

## 10. BRANDS AND COLLECTIONS PAGES

Both must be fully designed, image-led destinations at homepage quality.

Brands:
- A strong hero, brand index, all ten brands, real images, short brand stories, featured products and category/collection connections.
- Each brand detail route should have a distinctive brand-specific composition based on its real supplied imagery and actual catalogue, not a generic repeated template.

Collections:
- A strong editorial hero and four collection stories: The Daily Rotation, Court Culture, Off The Grid, The Classics.
- Distinct campaign images, varied layouts, actual curated products, story copy, collection navigation and related discovery.

## 11. OTHER ROUTES AND PAGE HEROES

Every existing public route that remains accessible must have a deliberate, well-designed hero/masthead and consistent shared navbar. Do not make every page identical: use a consistent design system but distinct page-specific composition, images, hierarchy and editorial purpose.

Audit and improve product detail, new arrivals, cart, checkout, order confirmation, wishlist, search, login/register, email verification, password reset, account, addresses, order history, size guide, contact/help, shipping/returns/FAQ/legal and any existing content routes. Preserve route compatibility and working interactions. Keep collaborations/journal/lookbook out of primary navigation and avoid making them prominent destinations, consistent with the user's latest priority.

### Product detail
- Large product image stage, one or at most two actual supplied views, product name/brand/actual price, accurate description, available sizes, size guide, quantity, add-to-bag, wishlist, stock only if real, delivery/returns information only if supported, product details, related and recently viewed items.
- Mobile gets a dedicated product layout with large image, thumbnail strip, back control, size selection, quantity, sticky purchase action above bottom navigation.

### New arrivals
- Distinct masthead, featured actual product, drop index only if supported, editorial intro, filters/sorting and substantial product grid. Do not simply duplicate Shop.

### Size guide
- Make the existing Kicks and Co. Standard / size reference useful, visual, clear and responsive. Do not invent sizing conversions or fit claims. Use existing accurate size data and disclaimers.

### Cart/checkout/account
- Premium, legible, accessible, responsive. Preserve demo-only checkout where current project is demo-only. Never claim real payment completion or charge a user.

### Admin
- Adapt clean dashboard visual reference into a proper ecommerce workspace: metrics, orders, products, inventory, customers, newsletter/messages and analytics based only on actual database values. Preserve auth, authorization, server-side checks and Supabase RLS. Never fabricate metrics or weaken security.

## 12. PRODUCT IMAGERY AND ASSETS

- Audit all supplied image assets and map each to the correct product/brand/category/campaign.
- Prefer genuine transparent PNG/WebP for isolated product cutouts. Do not use `mix-blend-mode: multiply` as a transparency hack.
- Never remove backgrounds from lifestyle/editorial photography.
- Preserve the shoe's true colour, silhouette, texture and proportions. Use `object-fit: contain` for isolated shoes and intentional `cover` crops for editorial imagery.
- Do not invent extra product angles or a working 360 viewer when no model/sequence exists.
- Use actual existing project assets; do not substitute unrelated generic stock images.
- If image assets are missing, document precisely which product/page lacks an appropriate image rather than silently reusing an unrelated shoe.

## 13. MOTION AND INTERACTION QUALITY

Use existing Motion for React and GSAP/ScrollTrigger only where installed and justified.

Implement meaningful interactions:
- Five-way homepage hero selection.
- Nine-way rotation selector and product-derived background transitions.
- Shop hero product selection/carousel.
- Category selection and filtering.
- Product-card hover/pressed states.
- Add-to-cart feedback.
- Wishlist toggle.
- Search and filter drawer.
- Navigation/mobile menu.
- Editorial image reveals and restrained parallax.

Rules:
- Every control must work; no decorative fake buttons.
- All pointer interactions need touch and keyboard equivalents.
- Respect reduced-motion preferences.
- No scroll-jacking, heavy unnecessary 3D, animation that blocks shopping, or animation on every element.
- Avoid layout shift and cumulative motion that makes reading difficult.

## 14. RESPONSIVE AND ACCESSIBILITY REQUIREMENTS

Treat mobile as a designed experience, not just a stacked desktop page.

Test at: 320, 360, 375, 390, 430, 600, 768, 900, 1024, 1280, 1440 and 1920 pixels.

Check and fix:
- Headline/wordmark overlap.
- Product image and text overlap.
- Narrow shop cards.
- Cropped or hidden sneakers.
- Uneven spacing and alignment.
- Horizontal page overflow.
- Buttons/filters outside viewport.
- Sticky navbar and mobile bottom-nav collisions.
- Footer overflow.
- Text clipped by chamfers.
- Fixed-height sections cutting off content.
- Safe-area insets.
- Touch target sizes.
- Focus visibility, semantic headings, labels, alt text and keyboard operation.

Use fluid responsive sizing; do not force desktop dimensions onto mobile. Keep large hero shoes visually important on small screens.

## 15. TECHNICAL QUALITY AND SECURITY

Preserve the project's existing stack and dependency versions unless a change is necessary and justified. Avoid unnecessary dependencies.

- Next.js App Router, React, TypeScript, Tailwind, existing Motion/GSAP, Supabase, Zod, React Hook Form, Lucide and existing integrations.
- No exposed secrets or committed `.env` files.
- No weakened Supabase RLS or authorization.
- No disabling ESLint, TypeScript checks, or build checks to make a failure disappear.
- No broad `any` additions, `@ts-ignore` patches, lint suppressions, or unsafe casts as shortcuts.
- Avoid hydration mismatch, broken server/client boundaries, invalid nested buttons, missing keys, broken links, missing images, console errors and layout shifts.
- Keep the site demo-safe. Do not introduce real payments, false inventory, fake order confirmation, fake reviews, or false partnerships.

## 16. REQUIRED TESTING

Run and report the actual results of:
1. Dependency installation using the lockfile (`npm ci` where appropriate).
2. TypeScript/typecheck script.
3. ESLint/lint script.
4. Production build.
5. Route inventory and broken-link checks.
6. Product catalogue audit: exactly 100 expected records, no duplicates, all images mapped/available, all brand/category relations valid.
7. Interaction tests: five hero selectors, nine rotation selectors, shop category buttons, search, sort, filter drawer, all product links, wishlist, quick-add, cart, size selection, checkout demo flow.
8. Responsive browser QA at every listed width.
9. Loader QA: three original sneakers visible, progress bar works, wordmark never overlaps, skip works, no flicker/replay.
10. Accessibility basics: keyboard navigation, focus, labels, contrast, reduced motion.
11. Supabase/auth/admin checks where safe credentials/configuration are available; otherwise report as not run.

If the local environment cannot run a command due to OS-specific binaries or missing credentials, state the exact reason and provide the Windows command the owner must run. Do not mark it passed.

## 17. FINAL REPLACEMENT PACKAGE

Deliver a package that is actually usable to replace the user's current version.

Preferred: `Kicks and Co.-MASTER-REPLACEMENT.zip` containing the complete updated project source and necessary assets, with dependencies/build caches/secrets excluded. Include:
- Complete source tree and public assets.
- `Kicks and Co.-MASTER-REDESIGN-PROMPT.md`.
- `Kicks and Co.-CHANGELOG.md`.
- `Kicks and Co.-REQUIREMENT-COVERAGE.md` mapping every requirement to changed files/routes and test evidence.
- `Kicks and Co.-QA-REPORT.md` with pass/fail/not-run states.
- Windows installation instructions and rollback instructions.
- Exact source version used and package file inventory.

If only an overlay patch can be delivered, call it `Kicks and Co.-MASTER-OVERLAY-PATCH.zip`, never call it a complete replacement. Include every changed/new file, manifest, backup/rollback instructions and a clear statement that it must be extracted over the exact source version.

The package must not contain `node_modules`, `.next`, `.git`, `.env`, service-role keys, private credentials or unrelated temporary files.

## 18. ACCEPTANCE CHECKLIST — DO NOT DELIVER UNTIL AUDITED

- [ ] Original three-sneaker white loader restored.
- [ ] Progress bar added.
- [ ] Kicks and Co. wordmark never overlaps sneakers at all tested sizes.
- [ ] Original five-interactive-sneaker homepage hero preserved and fully functional.
- [ ] Nine-sneaker rotation selector uses the requested product-label font and product-derived colour transitions.
- [ ] Old/original display font used for large headings throughout.
- [ ] One identical shared glass navbar across all public routes, with exactly five requested links.
- [ ] Unwanted ticker removed everywhere.
- [ ] Oversized homepage newsletter block removed; newsletter placed in compact footer.
- [ ] Shop has no permanent left sidebar.
- [ ] Shop hero is visually distinctive, interactive and substantially redesigned.
- [ ] Shop category selection buttons work.
- [ ] All 100 products are displayed/discoverable; no Show More button and no 12-product cap.
- [ ] Product cards are wide, image-led, legible and use consistent Kicks and Co. frames.
- [ ] Shop filters/search/sort/wishlist/quick-add work.
- [ ] Category page is expanded to homepage quality with multiple designed sections.
- [ ] Brands and collections pages are image-led and complete.
- [ ] Every other retained route has a designed page hero and responsive composition.
- [ ] Product/cart/checkout/account/admin functionality preserved safely.
- [ ] No invented prices, product details, stock, reviews, discounts or metrics.
- [ ] Responsive layouts checked at all twelve required widths.
- [ ] Typecheck, lint and production build results reported honestly.
- [ ] ZIP is integrity-tested and its inventory matches the manifest.
- [ ] Delivery is clearly identified as a complete replacement or an overlay patch; never mislabelled.

**Final instruction:** Make the real changes in the actual Kicks and Co. project. The user is not asking for another explanation of what could be done. Deliver the working replacement package and prove the changes against this checklist. If something cannot be completed, disclose it explicitly instead of pretending it is done.
