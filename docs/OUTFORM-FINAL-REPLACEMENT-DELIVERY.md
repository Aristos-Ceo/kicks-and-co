# Kicks and Co. — final replacement delivery

## What changed in this replacement

- Preserved the existing Next.js App Router project, Supabase integration, catalogue foundation, admin area, account routes, shopping bag, wishlist, product pages and checkout demonstration flow.
- Kept the original five-choice homepage sneaker hero and its product-driven colourways. The dominant headline now follows the active campaign label; the selected product, price and destination remain data-driven.
- Preserved the original three-hovering-sneaker intro composition and progress bar. The wordmark is kept in its own lower layout band so it does not compete with the shoe composition. The intro remains session-limited, skippable and respects reduced-motion preferences.
- Retained the nine-product Fresh for the Rotation selector and its two-second automatic rotation. The selector labels use the product/interface font role while large editorial headings continue to use the original display-font role.
- Rebuilt the shop feature area as one prominent featured sneaker panel with three adjacent selectable product cards, actual catalogue names/images/prices and working previous/next/dot controls.
- Kept the shop full-width, with no permanent left sidebar. Category chips, search, sort and expandable filters remain interactive. The catalogue renders all matching products without a Show More gate.
- Kept the expanded six-category editorial index and its category destinations.
- Reused the same SiteHeader component and five primary links (HOME, SHOP, CATEGORIES, BRANDS, COLLECTIONS) on the homepage and standard public page shell; added it to authentication views as well.
- Kept newsletter signup in the footer and restyled it as a compact footer utility rather than a large homepage campaign.
- When Supabase returns a partial active product set, the supplied local catalogue fills missing slugs so the complete provided 100-product selection remains discoverable. Database records take precedence for matching slugs.
- Added responsive layout rules for the shop feature and compact footer newsletter.

## Source and assets

This is a complete source replacement package. It includes the app, components, lib, Supabase files, configuration, package manifest/lockfile, documentation and public assets. It excludes `node_modules`, `.next`, `.git`, local secrets and build caches.

## Verification performed in the packaging environment

- `tsc --noEmit`: passed after the final source edits.
- ESLint CLI invoked through Node (`node node_modules/eslint/bin/eslint.js .`): passed with no reported diagnostics.
- Catalogue source structure: ten brand groups with ten products each (100 supplied catalogue products).
- Shop rendering: all filtered matches are rendered; no pagination/Show More truncation is used.
- Build: attempted, but could not run in this Linux packaging environment because the included installed dependency tree did not contain a Linux Next.js SWC binary. This is an environment/dependency-binary limitation, not a successful build. The replacement ZIP excludes node_modules; run `npm.cmd ci` on Windows before `npm.cmd run build` to install the correct platform binary.
- Browser visual QA at physical viewport sizes and live Supabase/payment/fulfilment tests were not available in this packaging session. Do not interpret static checks as live-service or cross-device certification.

## Font licensing note

The project retains the two-role font system: original display role for large headings and the newer product/interface role for product labels and controls. The supplied project does not contain licensed WOFF2 files for Sneakers Max 100 or Sentino. The CSS includes family names and safe fallbacks; add the licensed font files locally only after obtaining the appropriate web licences.
