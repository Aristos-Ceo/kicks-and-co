# KICKS AND CO. — REFINEMENT 02 MASTER IMPLEMENTATION PROMPT
## Loading identity, editorial typography, complete Shop experience and category destination

### Role and operating standard
Act as a senior creative director, premium sneaker-commerce UX/UI designer, Next.js App Router engineer, React/TypeScript specialist, accessibility reviewer, responsive-design engineer and QA lead. Work only in the Kicks and Co. repository. BITE RIOT is a visual reference for interaction rhythm and a strong menu/catalogue presentation only; it is a separate brand and project. Never copy BITE RIOT branding, assets, copy, food content or code into Kicks and Co.

Treat the latest supplied Kicks and Co. project archive and existing catalogue/database records as the source of truth. Preserve all working routes, product identifiers, product data, authentication, server actions, Supabase security and demonstration-only checkout behaviour. Do not invent product information, prices, inventory, sizing claims, brand partnerships or payment processing.

### Primary objective
Refine the existing implementation to match the owner's specific visual feedback. Do not replace the established three-sneaker loading composition or five-choice homepage hero. Improve the loading progress treatment, typography hierarchy, Shop page, full catalogue presentation and category destination while preserving the overall Kicks and Co. identity.

### 1. Loading screen — preserve the existing three-sneaker composition
- Keep the previously prepared loading screen with three floating sneakers: one central hero sneaker and two smaller supporting sneakers.
- Keep the light/white loading background and soft realistic shadows.
- Add a clear, refined horizontal loading progress bar at the bottom edge. The bar must visibly animate from 0 to 100% over the existing short intro duration.
- Keep the wordmark in its own dedicated visual lane below the sneaker composition. The Kicks and Co. lettering must never overlap, collide with, or be obscured by any of the three sneakers at desktop, tablet or mobile widths.
- Keep the skip-intro control, reduced-motion behaviour, session-once behaviour and safe animation cleanup.
- Use an accessible progressbar role with minimum/maximum values and a useful label.
- Do not add extra sneakers, obscure the logo or turn the loader into a full-screen marketing page.

### 2. Homepage hero — preserve five interactive sneaker choices
- Retain the five-option interactive sneaker/colourway switcher already present in the homepage hero.
- Keep the active product image, theme colour, label, product copy, price, CTA and active selector in sync.
- Keep the current premium editorial layout and motion transitions.
- Preserve the existing headline treatment: the small editorial kicker (for example “THE NEW ENERGY / 01 — COURT ICON”) and the large display-font headline “FIND YOUR NEXT FORM.”
- Do not remove the five choices, replace them with a static image, or turn them into a generic product carousel.

### 3. Typography hierarchy — restore the older display font for all major headings
- Use the existing Kicks and Co. display-font token (`--font-display`, intended for Sneakers Max 100 or its configured fallback) for the hero headline and every major editorial/page/section heading across public pages.
- Keep the editorial italic/serif accent where already used in headline phrases such as “NEXT FORM.”
- Use the existing product/interface font token (`--font-product` / Sentino stack) for product names in the nine-pair rotation, catalogue product titles, prices, descriptions, body copy, labels and controls.
- Preserve the liked nine-product rotation labels and order: 01 Air Max 90 — Nike; 02 Samba OG — Adidas; 03 Air Jordan 4 Retro — Jordan; 04 9060 — New Balance; 05 GEL-KAYANO 14 — ASICS; 06 Speedcat OG — Puma; 07 XT-6 — Salomon; 08 Chuck 70 High — Converse; 09 Clifton 10 — HOKA.
- Do not globally force the condensed display font onto product names, prices, body copy or controls.
- Do not claim the licensed font files are bundled unless they are actually supplied. Preserve legal fallback stacks.

### 4. Global navigation
- Maintain the shared glassmorphism navigation on all public pages: translucent light surface, backdrop blur, subtle border and restrained shadow.
- Keep the primary links HOME, SHOP, CATEGORIES, BRANDS and COLLECTIONS, with clear active states.
- Keep mobile navigation and the quick-shopping dock usable and free of overlap.

### 5. Shop page — homepage-level design quality
- Remove the permanent desktop left filter sidebar. The product experience must use the full available content width.
- Replace the current plain Shop masthead with a distinctive, interactive editorial product hero.
- Use three centered feature cards inspired by the supplied UI direction: three distinct colour fields (violet, infrared red and deep teal), a 60/40 image/content split, large photorealistic product cutouts, product brand and name, factual description, actual catalogue price and a clear detail CTA.
- Product imagery should visually bridge the coloured image field and white product-information panel. Use contain-fit product images and subtle shadows; do not mask lifestyle photography.
- Add a responsive selector/pagination control so the featured card focus can change. Cards should lift subtly on hover and their CTAs should respond with clear hover/pressed states.
- Maintain broad content widths, comfortable gutters, generous product imagery and readable product information. Avoid narrow cards, cramped columns and excessive empty space.
- Include category selection buttons: ALL FORMS plus every actual catalogue category. Keep them visible and horizontally scrollable on small screens.
- Keep search, brand, category, size, colour, price, edit/availability filters and sorting where supported by the actual catalogue. Put filters in a collapsible inline panel or sheet, not a permanent sidebar.
- Display every product returned by the complete catalogue query immediately. Do not paginate the initial catalogue, cap it at 12, or require a “SHOW MORE” button. The only reduction in displayed products should come from a user's active search/filter selections.
- Keep category grouping and accurate result counts. Ensure the initial view includes all 100 catalogue products when the source query returns 100.
- Preserve quick add, wishlist, size availability and product-detail navigation.
- Preserve the size-guide and category discovery links below the catalogue.

### 6. Category page — extend to the homepage design standard
- Replace the short/plain category introduction with a substantial editorial hero, clear headline, meaningful copy, strong category image, visual index label and CTA into the six-category grid.
- Add a manifesto/editorial band to introduce the six different sneaker worlds.
- Keep all six real categories and their correct existing destinations: Lifestyle, Running, Basketball, Classics, Outdoor and Skate.
- Use an image-led, asymmetric/architectural card layout with substantial image height, strong display typography, category-specific labels, descriptions and clear navigation affordances.
- Add a considered end-cap that links to the complete Shop catalogue.
- Keep all content responsive, with a deliberate one-column mobile composition and no horizontal overflow.

### 7. All other public pages
- Retain their individual route content and functionality.
- Give existing page mastheads a coherent editorial treatment: strong display-font title, concise supporting copy, subtle geometry, refined background/colour treatment and consistent spacing.
- Do not replace all pages with one cloned hero. Preserve each page's purpose and existing page-specific content.
- Keep the global glass navigation consistent throughout.

### 8. Engineering and preservation rules
- Use the existing Next.js App Router, React, TypeScript, Tailwind/CSS, Motion and Supabase architecture as already configured.
- Do not weaken TypeScript, ESLint, middleware, authorization or Supabase RLS to make checks pass.
- Do not expose secrets or add unnecessary dependencies/migrations.
- Respect reduced motion, keyboard focus, semantic controls, alt text and accessible labels.
- Avoid layout shift, text clipping, product-image cropping and fixed-width overflow.
- Do not change the checkout into a live payment flow. No card details or real charges.

### 9. Required verification and delivery
- Verify TypeScript and ESLint for changed files and the project scripts where environment permits.
- Parse the modified CSS.
- Verify all catalogue records are rendered without an artificial 12-item cap and that no Show More control remains.
- Verify the five-choice homepage hero and three-sneaker loader remain intact.
- Verify the category list contains the six established categories.
- Prepare an overlay ZIP with only changed/new project files plus the master prompt, manifest, installation/rollback instructions and QA report.
- Do not include node_modules, `.next`, `.env`, credentials, Git history or unrelated generated caches.
- Report honestly which checks passed and which require the owner's Windows environment or live Supabase configuration.

### Acceptance checklist
- [ ] Three hovering sneakers retained on the white loading screen.
- [ ] Animated loading bar visible at the bottom.
- [ ] Kicks and Co. wordmark has a dedicated lane and never overlaps sneakers.
- [ ] Homepage still has five interactive sneaker selections.
- [ ] Main/editorial headings use the established display font.
- [ ] Nine rotation product labels use the product/interface font.
- [ ] Glassmorphism navbar remains shared across public pages.
- [ ] Shop has no permanent left sidebar.
- [ ] Shop hero has three interactive, colour-coded product cards.
- [ ] Shop category buttons cover all real categories.
- [ ] All 100 catalogue products display immediately when returned by the source query.
- [ ] No “SHOW MORE” button or 12-product initial cap.
- [ ] Shop grid is wide, readable and responsive.
- [ ] Category page has a substantial hero, editorial band, six category cards and a Shop end-cap.
- [ ] Other page mastheads share the improved editorial standard without losing their distinct content.
- [ ] Existing cart, wishlist, size selection, authentication, admin and demo checkout behaviours are preserved.
- [ ] TypeScript, ESLint, CSS parsing and ZIP integrity results are reported accurately.
