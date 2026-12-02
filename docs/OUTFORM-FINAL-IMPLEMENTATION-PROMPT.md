# Kicks and Co. — Final Full-Stack Build & Quality Prompt

## Role and outcome

Act as a principal full-stack engineer, senior product designer, ecommerce UX architect, motion designer and QA lead. Finish Kicks and Co. as a polished, image-led, multi-page sneaker ecommerce experience. Do not produce a generic AI storefront, a single-page mockup, or a collection of visually identical templates. Work in the existing independent Kicks and Co. codebase; do not import, merge, reuse or modify BITE RIOT source, assets, credentials or deployment configuration.

The goal is one coherent brand world with a complete shopping journey, editorial storytelling, customer accounts, a secure administration workspace and responsive layouts. Preserve existing working features while correcting inconsistencies. Do not remove routes, catalogue data, product assets, Supabase setup or admin functionality merely to simplify the implementation.

## Non-negotiable design direction

Use the supplied `sneaker design.zip` reference pack (11 images) as the primary visual source. Reproduce its design language faithfully across the entire site: composition, layout proportions, spacing rhythm, card geometry, image staging, campaign shapes, navigation treatment, product information hierarchy, mobile patterns and form layouts. Combine reference patterns where a page needs a more complete experience. Do not stop at changing fonts or adding rounded corners.

Translate the references into Kicks and Co.'s own identity. Do not copy third-party logos, protected brand artwork, marketing copy or product photographs. Use Kicks and Co.'s supplied assets; create clearly labelled placeholders when a needed image is absent, and keep placeholders easy to replace later.

The overall site must be light/mixed, not an all-dark theme. Use paper white, ivory, soft cool grey, graphite and restrained navy as the neutral foundation. Let campaign and product accents come from the selected sneaker imagery (cobalt, crimson, volt, silver, orange, etc.). Do not introduce unrelated colour palettes or a green/beige dominant theme. Keep campaign sections expressive, but keep shopping and account surfaces calm, readable and product-first.

### Typography

Use Barlow Condensed for display headings and the wordmark, DM Sans for body/UI copy, Instrument Serif only for selected editorial emphasis, and IBM Plex Mono for metadata and small labels. Do not use Space Grotesk or the generic default AI-startup typography treatment. Keep tracking, line-height and heading widths deliberate; avoid excessively compressed letter spacing, tiny metadata and inconsistent font fallbacks.

### Shared interface system

- Consistent frosted-glass navigation with readable contrast, responsive spacing, active route indicators and stable positioning.
- Desktop navigation for Shop, New In, Categories, Brands, Collections and Journal; utility access for Search, Account, Wishlist and Bag.
- A dedicated touch-first mobile menu and five-item bottom navigation (Home, Shop, Search, Saved, Bag) with live counts.
- Cart and wishlist counts must update immediately in the same tab and across tabs.
- Rounded buttons, filters, size controls, inputs and product surfaces; use consistent radii and spacing tokens.
- Clear hover, focus-visible, pressed, selected, disabled, loading, empty, success and error states.
- No horizontal overflow, clipped copy, overlapping controls, broken image crops or sticky elements covering content.
- Respect `prefers-reduced-motion`; animation must never block navigation or shopping.

## Motion and interaction direction

Use Motion for React for product selection, page/interface transitions, drawers, button feedback, card states and lightweight micro-interactions. Use GSAP + ScrollTrigger for a small number of editorial reveals and gentle image parallax; do not scroll-jack or animate every element. Use magnetic buttons only when they remain usable on touch devices. Add subtle image depth and hover movement without compromising readability or performance.

The five-sneaker hero is central. Selecting a sneaker must change the product image, background treatment, accent colour, headline emphasis, copy, CTA, selector state, lighting/decorative geometry, product label, price and destination as one coherent campaign. Keep the surrounding site neutral. Use one product view per shoe, maximum two when supplied; do not invent a fake 360-degree viewer or extra angles. A real 3D/360 experience can be added only if genuine model/sequence assets are supplied. Scroll-triggered parallax may add depth to campaign photography; exploded shoe-component views must wait until genuine layered component assets are supplied, never fabricate technical internals.

## Reference research to use

Use these as design and implementation references, not as templates to copy wholesale:

- User-provided visual references: Figma Community sneaker ecommerce kits; Webflow Made in Webflow sneaker showcases; Framer Marketplace; Dribbble sneaker website and animation studies; Behance sneaker UX case studies; ThemeForest, Envato Elements and UI8 commerce kits; Awwwards and Godly for high-craft editorial motion.
- [MotionSites.ai](https://www.motionsites.ai/motionsite) prompt-led design principle: avoid generic AI output by specifying typography, spacing, hierarchy, visual storytelling, responsive composition and restrained motion in concrete terms. Its “without AI slop” framing is a quality constraint, not a template to imitate.
- Motion.dev / Motion for React for interactive transitions.
- GSAP + ScrollTrigger for selected editorial reveals and parallax.
- Aceternity UI, Magic UI, Cult UI, Motion Primitives and Hover.dev as implementation references for individual interactions only; do not assemble the site from random component-library demos.
- [Webflow sneaker showcases](https://webflow.com/made-in-webflow/sneakers) and the Lemkus footwear ecommerce case study for footwear-specific navigation, catalogue and customer-journey thinking. Use 360-degree showcases only as interaction research; Kicks and Co. keeps one product view, maximum two supplied views, unless the owner later supplies a genuine 3D model.

## Complete page and content scope

### 1. Loading experience
- Kicks and Co. animated wordmark, five-second maximum intro, floating sneaker imagery, subtle background lighting, progress indicator and smooth transition.
- Skip immediately when the page is ready or when reduced motion is preferred; do not replay unnecessarily during one session.
- Copy: `Kicks and Co. / FIND YOUR NEXT FORM. / A different rotation begins here.`

### 2. Homepage `/`
- Announcement bar and responsive frosted-glass navigation.
- Five-sneaker interactive campaign hero with full colourway morphing.
- Six category discovery tiles: Lifestyle, Running, Basketball, Classics, Outdoor and Skate.
- Nine-product featured rotation and new arrivals with price and wishlist controls.
- Large editorial campaign, four featured collections, ten-brand directory preview, three journal stories, newsletter and complete footer.
- No brand ticker/marquee section.

### 3. Catalogue and discovery
- `/shop`, `/new-arrivals`, `/search`, `/categories`, `/categories/[slug]`.
- Shop banner, category links, desktop filters and mobile filter drawer, search, sorting, product count, pagination/load-more, recently viewed products and robust no-results state.
- Filters: brand, category, size, fit where known, colour, price, availability, new and featured.
- Product cards show image, brand, name, category, price, available colour/size information where known, wishlist and quick-add/quick-view.
- Category pages must have distinct imagery, editorial introduction, featured products, relevant brands/collections, filters and related categories—not simply a renamed shop page.

### 4. Brands and collections
- `/brands`, `/brands/[slug]`, `/collections`, `/collections/[slug]`.
- Ten catalogue brands: Nike, adidas, Jordan, New Balance, ASICS, Puma, Salomon, Converse, Vans and HOKA. Keep the actual catalogue brand set consistent across directory, filters, product relations and admin.
- Each brand gets its own identity, campaign image, intro/story, featured models, category links, product catalogue and related editorial.
- Four collections: The Daily Rotation, Court Culture, Off The Grid and The Classics. Each gets a campaign hero, editorial story, curated products, imagery, related collections and journal links.

### 5. Product detail `/products/[slug]`
- Product image stage/gallery (one view, maximum two supplied views), zoom where supported, clear brand/name/category/price/colourway/SKU, description, available sizes, live stock state, material/specification fields only when verified, size guide, add-to-bag, wishlist, delivery/returns disclosure, details accordions, story, related products and recently viewed items.
- Unavailable sizes cannot be added. Product variants and stock must come from real product data; do not invent availability.
- Mobile gets a dedicated gallery and sticky add-to-bag action positioned above the bottom navigation.

### 6. Cart, wishlist and checkout
- `/cart`, `/wishlist`, `/checkout`, `/order-confirmation` (retain the legacy success route for compatibility).
- Cart: line items, image, size/colour, quantity, remove, save for later, subtotal, delivery disclosure and checkout CTA. Empty state must lead to shopping.
- Wishlist: guest local persistence and authenticated Supabase persistence; merge safely when a guest signs in.
- Checkout: email, name, phone, country, region/state, city, street, additional address, postal code and delivery instructions; order review and validation.
- This is a demonstration store: never request card/bank credentials, never charge, and never claim payment was received. When Supabase is configured, create an unpaid demo order, validate product and size-level stock, save order and line items, and do not reserve/decrement inventory. Without Supabase, clearly label the browser-local demo path.
- Confirmation shows reference, products, sizes, quantities, totals and delivery details. A database-backed order must be visible to the authenticated customer's account.

### 7. Customer authentication and account
- `/login`, `/register`, `/forgot-password`, `/reset-password` or the existing update-password route, `/verify-email`.
- `/account`, `/account/profile`, `/account/orders`, `/account/orders/[id]`, `/account/addresses`, `/account/wishlist`, `/account/settings`.
- Supabase Auth for signup, login, email verification, resend confirmation, password recovery/update and logout.
- Customer dashboard with profile, order history/status, saved addresses, wishlist preview and settings.
- Customers can access only their own records. Address CRUD must be protected by RLS.

### 8. Journal and lookbook
- `/journal`, `/journal/[slug]`, `/lookbook`.
- Six or more original editorial stories across Sneaker Culture, Style & Rotation, Design & Craft, Movement, Brand Stories and Guides.
- Article page includes category/date, title, intro, hero, structured body, supporting imagery, author, related stories and share links.
- Lookbook is an editorial image experience with shoppable product links, campaign gallery and related collections.

### 9. Brand information and support
- `/about`, `/contact`, `/shipping`, `/returns`, `/size-guide`, `/faq`, `/privacy`, `/terms`.
- Contact form validates and stores messages when the database is configured; admin can review and manage the support inbox. Never claim an email was sent unless a mail provider is configured.
- Shipping, returns, legal identity, taxes and contact details remain configurable draft content until the owner supplies verified business details.
- Size guide covers UK/US/EU and measurement guidance; brand-specific fit claims must be verified.

### 10. Newsletter
- Homepage signup, validation, duplicate handling, consent copy, stored subscriptions, success/error states and unsubscribe flow.
- Production unsubscribe must use a unique signed token sent to the subscriber's inbox. A demo email-entry unsubscribe form must be labelled as a demo, not as identity verification.

### 11. Secure admin `/admin`
- Separate, information-dense admin shell and dashboard metrics, recent orders, customers, low stock, top products and activity charts.
- Modules: products, product image upload, brands, categories, collections, orders, order details/status, customers, inventory/size availability, journal, newsletter, contact messages, homepage content and settings.
- Real CRUD operations, image uploads, search/filter/sort, validated forms, success/error feedback and confirmation for destructive actions.
- Server-side administrator role verification, protected routes/actions, Supabase RLS and Zod validation. Service-role credentials must remain server-only. Customer and admin permissions must be separated.

## Data and architecture

- Next.js App Router, React, TypeScript, Tailwind CSS, Motion for React, GSAP + ScrollTrigger, Supabase Postgres/Auth/Storage/RLS, Zod, React Hook Form and Lucide React.
- 100 product records, ten brands, six categories, four collections and at least six journal articles.
- Product data includes slug, brand/category, original Kicks and Co. copy, price/currency, image, colourway, sizes, SKU, stock, specs, featured/new flags and related products.
- Database-first data with clear local fallback for the demo catalogue. No fake live database state.
- Correct metadata, Open Graph, sitemap, robots, semantic landmarks, keyboard access, labels, alt text and accessible focus states.

## QA acceptance criteria

- Every route renders; no dead links or broken image paths.
- Desktop, tablet and mobile layouts are inspected at 1440, 1024, 768, 390 and 360 px.
- Navbar alignment, active route, sticky behavior, menu, utility icons and live counts are consistent across homepage and inner routes.
- Product filtering/sorting/search, wishlist, cart, size selection, demo checkout and confirmation are tested.
- Supabase signup/login/recovery, RLS, address CRUD, order visibility, admin role restriction, product upload and admin CRUD are tested against a dedicated project.
- No hydration warnings, console-breaking errors, TypeScript errors, ESLint errors, CSS parse errors or missing images.
- `npm run typecheck`, `npm run lint` and `npm run build` must pass before deployment.
- Record unverified requirements honestly; never claim browser, build, database or production verification that was not actually performed.

## Anti-generic design rules

Do not use: generic startup hero layouts, oversized gradients without product context, repetitive three-card grids on every page, random bento layouts, Space Grotesk/Inter-like default AI typography, decorative ticker strips, fake 3D/360 effects, unverified product specs, empty filler pages, dark-only styling or motion that delays shopping. Every page needs a reason for its layout and a clear visual relationship to the supplied references.

---

# FINAL VISUAL CORRECTION — OWNER'S NOVEMBER 19 BRIEF

This section takes priority wherever it refines an earlier visual direction. Preserve the existing Kicks and Co. project, all working commerce/auth/admin behaviour, the five-second intro loader, the 100-product catalogue and the original 11-image sneaker design reference pack. Do not simplify the site into a generic template.

## Shared navigation — one system everywhere

- Use one and the same frosted-glass / glassmorphism public storefront navbar on every public page: homepage, shop, new arrivals, category, brand, collection, product, journal, lookbook, cart, checkout, authentication and customer-account pages.
- Keep the same logo, navigation destinations, icon order, dimensions, spacing, active-link treatment, frosted surface, border, blur, shadow and responsive behaviour. Do not create alternate homepage, product, cart or account storefront navbars.
- Keep the mobile menu and mobile quick-navigation consistent with that same system.
- Remove the entire announcement/ticker strip that reads “THE NEXT ROTATION STARTS HERE / LAGOS · EVERYWHERE / CURATED SNEAKERS / 001”. Do not reintroduce it in another form.

## Homepage refinements

- Preserve the five-second floating-sneaker Kicks and Co. loading experience. It is approved and must not be redesigned as part of this correction.
- Make the five colourway hero selections visually distinct. The selected sneaker's actual colour must be prominent and saturated; supporting light, neutral and tinted background effects should frame the shoe rather than overpower or wash it out. Maintain coherent copy, accent, CTA, selector and destination changes.
- Keep “FRESH FOR THE ROTATION” as the product section title, but replace the small blue side panel with a purposeful editorial feature card that explains the current edit, communicates why the selection is interesting and provides a useful route into the new-arrivals catalogue. It should look like a designed editorial object, with layered gradients, geometry and clear hierarchy.
- Rebuild “THE Kicks and Co. POINT OF VIEW” as a visually rich editorial composition. Preserve the meaningful 10 selected labels / 100 curated silhouettes / 06 ways to move metrics, but present them with layered vector or CSS shapes, orbital geometry, a designed graphic panel, rich typography and fuller explanatory copy. Avoid a bare row of numbers on a plain background.
- “THE COLLECTIONS” must become a high-impact, image-led, interactive gallery. Use large campaign imagery, varied card proportions, overlapping details, subtle glass labels, clear story copy, motion on hover/scroll and all four collection links. Use supplied imagery and clearly replaceable placeholders when necessary. All four collections must be visible on desktop and mobile; do not hide the fourth collection.
- Recompose the 10-brand directory to use the available visual area. Use the brand campaign images, varied card sizes, deliberate image crops, layered overlays, glass details and useful brand context. Avoid repetitive, empty text tiles. Keep all ten brands accessible.
- Remove the homepage standalone “MORE THAN WHAT'S ON YOUR FEET” journal promotion block. Replace it with a useful visual discovery feature, such as a rotation-building / category / fit / lookbook guide, with supporting imagery and meaningful navigation.
- Remove the separate homepage “JOIN THE MOVEMENT / STAY IN THE ROTATION” signup block. Place the newsletter signup and its explanatory copy in the shared footer so it appears consistently across the site. Keep footer links, help, account, social placeholders and legal links useful and complete.
- Do not use a flat, identical background for every section. Build a controlled visual rhythm using pale paper, cool greys, soft blue, warm blush, graphite, subtle grain/dot patterns, radial lighting, gradient fields, SVG linework, geometry and image-led surfaces. Keep the palette cohesive and avoid an all-dark or green/beige-dominant design.

## Shop page visual direction

- Follow the supplied minimal ecommerce reference: pale-grey outer canvas, centered airy content, clear “SHOES”/shop heading hierarchy, compact left filter rail, a three-column desktop product grid, a sort control at the top-right, high-quality three-quarter product images, product name, colour information only when real data exists, price, wishlist heart and restrained product badges.
- Use rounded image stages, subtle shadows, light borders and a restrained red/blue accent drawn from the product photography. Use a rounded “SHOW MORE” control for progressive product loading.
- Filters must be real and data-backed. Keep available product type/category, brand, size, colour (only if real colour metadata exists), price and stock filters. Do not show pretend filters for closure, height, width, technology or features when those attributes are not in the product schema.
- Mobile must become a dedicated touch-first browsing experience: two-column product cards, compact search and category chips, a filter drawer, readable product details and persistent bottom navigation without overlap.
- The 100 catalogue product records must map to 100 distinct, existing product image paths: ten images per each of Nike, adidas, Jordan, New Balance, ASICS, Puma, Salomon, Converse, Vans and HOKA. Do not substitute one image for multiple models or create fake model-specific image claims.

## Authentication and mobile design references

- Authentication should use a polished split composition with a large rounded visual panel and a calm white form card. Use the provided purple-gradient / illustrated astronaut direction as a visual reference, translated into Kicks and Co.'s identity with a clearly replaceable custom illustration asset. Do not add non-functional Google/Facebook buttons unless the matching Supabase OAuth providers are actually configured.
- Keep real Supabase email/password signup, login, verification and password recovery actions. Preserve validation, pending, success and error states.
- Mobile layouts should borrow the supplied three-screen sneaker app patterns: catalog discovery, product detail and onboarding/account. Use real Kicks and Co. products, real prices and actual product variants. The visual examples are references, not permission to show Ukrainian text, fake reviews, fictitious ratings, fake euro prices or unsupported product specifications.
- On mobile, prioritize clear search, category chips, large sneaker photography, size selection, quantity controls, add-to-bag, wishlist and a consistent floating/bottom navigation treatment. Do not use a desktop page simply stacked vertically if a dedicated mobile composition is feasible.

## Implementation and QA rules

- Preserve the existing database schema, Supabase RLS, customer/admin authorization, routes, catalogue, cart, wishlist, checkout and demo-payment safety constraints.
- Keep demo checkout free of card/bank details and clearly identify it as unpaid demonstration ordering.
- Do not claim that build, browser, mobile, database or live-auth tests passed unless they were actually run successfully.
- Before delivery, verify all 100 product image references exist and are unique; all local asset references resolve; every public route uses the same public glass navbar; the removed ticker and duplicate homepage newsletter/journal blocks are absent; all four collections and ten brand images render; and desktop/mobile layouts have no horizontal overflow or obscured controls.
