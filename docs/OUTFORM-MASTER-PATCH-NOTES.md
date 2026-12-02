# Kicks and Co. master reference patch — 19 November 2026

This is an incremental overlay patch for the Kicks and Co. project. It does not replace the repository, product catalogue, Supabase schema, environment configuration, package manifest, lockfile, or the existing five-second intro loader.

## Applied

- Replaced the site's display/body/metadata font system with Barlow Condensed, Manrope, Instrument Serif and IBM Plex Mono. Removed the stale Space Grotesk display declaration from the stylesheet.
- Replaced the separate homepage header with the same shared glassmorphism header used by all PageShell storefront routes.
- Removed the announcement/promo ticker from the shared header.
- Added the HOME / NEW / MEN / WOMEN / COLLABS / STORE navigation and retained search, account, wishlist and bag actions.
- Added a compact five-item mobile bottom navigation with live wishlist and bag counts.
- Moved newsletter signup into the shared footer and removed the standalone homepage newsletter block.
- Preserved the five-colourway interactive homepage hero and the original five-second animated intro component.
- Reworked the campaign feature with a newly generated brown-suede, low-angle lifestyle campaign image and the REIMAGINED COMFORT headline.
- Replaced the homepage journal promotion block with a useful four-path sneaker finder.
- Reframed the Kicks and Co. directory copy and built an asymmetric image-led directory layout with varied tile sizes on desktop and mobile.
- Made all four homepage collection tiles visible and gave the collection mosaic a more deliberate editorial composition.
- Restyled the Kicks and Co. point-of-view metrics as a light, layered editorial panel.
- Reworked the shop catalogue into a white product surface with a desktop filter rail, mobile filter drawer, sort control, three-column desktop product grid, and SHOW MORE action.
- Added data-backed catalogue filters for brand, product type, EU size and price. A colour filter is intentionally omitted because the current product data only records the generic value “Core / assorted”; unsupported gender, closure, height, width, technology and feature filters are not fabricated.
- Reworked login and registration into a purple-gradient split experience with a custom astronaut illustration, while keeping the existing Supabase authentication actions and validation.

## Preserved

- Existing product data, product slugs, category and brand routes.
- Supabase migrations, server actions, authentication and RLS implementation.
- Existing product detail, cart, wishlist, checkout and admin code.
- The existing intro loader component and its session-based five-second behaviour.
- `.env.local`, `.git`, `node_modules`, package files and user-specific settings (these are not part of this patch).

## Asset and catalogue audit

- Catalogue data contains 100 products, 100 unique IDs, 100 unique slugs and 10 brands.
- All 100 product image paths resolve to files in `public/assets/Products`.
- The catalogue has 100 distinct image paths; a byte-level check found one repeated image file in the ASICS folder (ASICS `7 (2).jpg` and `9.jpg`). That source-image duplication is not silently replaced with an invented product image. The corresponding model-to-image mapping should be visually reviewed when the final product photography is supplied.
- The new campaign asset is included at `public/assets/Editorial campaign feature/outform-comfort-campaign.png`.
- The astronaut illustration is included at `public/assets/placeholders/outform-astronaut.svg`.

## Verification performed in this environment

- TypeScript/TSX/JS syntax transpilation: 162 source files parsed with zero syntax diagnostics.
- Edited direct asset paths: no missing referenced files.
- Product catalogue: 100 products, unique IDs/slugs, 10 brands; no missing image paths.
- CSS brace count: balanced.

A full `npm run typecheck`, Next.js production build, live Supabase test and browser/mobile visual QA were not completed here. Dependency installation timed out in this environment, so do not interpret the syntax pass as a full build pass. Run the Windows commands in `PATCH-INSTALL-WINDOWS.txt` after applying the patch.
