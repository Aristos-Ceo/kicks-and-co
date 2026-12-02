# Kicks and Co. — Whole-site visual redesign

## Scope delivered in this working edition

This update is applied to the existing Next.js application. It does not replace the application or remove its established routes, catalogue records, client-side cart/wishlist behaviour, Supabase integrations, or protected admin structure.

### Shared visual system
- Consolidated the active public styling into `app/globals.css` (the new design-system rules are included at the end of the existing global stylesheet so there is one global CSS import).
- Established a consistent white / cool-grey / graphite / cobalt system, with controlled red and editorial accents retained in existing campaign areas.
- Kept the five Google font families already selected for this project: Archivo Black, Space Grotesk, DM Sans, IBM Plex Mono and Playfair Display. No commercial MyFonts or Envato font files were added because no licensed font files were supplied.
- Standardised rounded CTA buttons, controls, fields, chips and interactive states.
- Applied chamfered image-frame treatments to product, editorial, brand, category, collection, collaboration and lookbook imagery.
- Improved typography sizing, wrapping, content widths, borders, surface treatments, shadows and spacing across public and admin page families.

### Responsive reconstruction
- Added responsive rules for wide desktop, tablet, mobile and narrow mobile layouts.
- Reworked product grids to three columns on wide desktop and two columns on mobile.
- Reworked account overview into a stacked mobile layout and admin navigation into a wrapping tablet/mobile navigation area.
- Added a mobile filter-sheet presentation for the catalogue's existing filter controls.
- Kept the floating mobile navigation and placed the mobile product purchase bar above it.
- Added safe-area spacing and reduced-motion handling.

### Homepage refinements
- Kept the existing five-sneaker selectable hero and the nine-item Fresh for the Rotation interaction.
- Reworked the four homepage discovery pillars to Everyday, Performance, Heritage and Exploration while preserving all six underlying catalogue categories and their category routes.
- Replaced the former three editorial collection tiles in Modern Rotation with actual catalogue product cards for Nike Air Max 90, adidas Samba OG and Jordan Air Jordan 4 Retro. Their product data, prices, links, wishlist and quick-add controls come from the existing product records and ProductCard component.
- Updated the Current Edit copy to the requested editorial message.
- Expanded the Product Anatomy callouts to six, keeping labels to visible design details rather than unverified performance claims.

### Existing route coverage retained
The existing App Router pages remain in place, including the storefront, shop, search, new arrivals, brands and brand details, collections and collection details, categories and category details, collaborations, journal and articles, lookbook, product details, cart, wishlist, checkout and demo confirmation, customer authentication and account pages, policy/help pages, and protected administration modules.

## Important implementation boundaries

- The project archive supplied for this task did not contain a `package-lock.json`; one was not fabricated. An offline lockfile generation attempt could not complete because the npm cache did not contain the dependencies.
- The archive did not include `.git` metadata. Existing Git history therefore could not be carried into this ZIP or pushed from this environment. The repository URL documented in the brief remains the intended remote.
- The supplied project did not include licensed Sneakers Max 100 / Sentino font files. The current five-family Google Fonts setup is retained; licensed local WOFF2 fonts can be swapped in when supplied.
- No new generated shoe cutouts were created. Existing transparent product assets are used where the catalogue already maps them; original photography remains intact for editorial use.
- The project uses an existing shared component architecture. This pass upgrades the design layer and selected homepage composition while preserving the existing functional components and routes.
