# Kicks and Co. — Rotations 006–014 implementation record

This source package is the complete Kicks and Co. project with the approved five-sneaker homepage direction retained. It is not a BITE RIOT derivative and contains no BITE RIOT source or assets.

## Implemented coverage

- **006 — Shared foundation:** editorial typography, navy/blue/ivory/graphite palette, frosted navigation, responsive menus, button/input states, footer and reduced-motion handling.
- **007 — Discovery:** shop, new arrivals, query-based search, category campaigns, catalogue search/filter/sort, mobile filter panel, empty state and load-more.
- **008 — Brands and collections:** database-backed brand and collection directories/details, distinct campaign compositions, featured models, related links and product catalogues. The ten supplied brand image treatments and four supplied collection campaign images are reused.
- **009 — Product experience:** product gallery, size selection, add-to-bag, wishlist, style notes, delivery/returns disclosure, details accordions and related products. Product data is read from Supabase when configured, with the bundled 100-product catalogue as a local fallback.
- **010 — Shopping journey:** editable local cart quantities, remove, wishlist, size-aware quick add, demo checkout and a confirmation page. Checkout does not collect payment credentials, charge a customer, reserve stock or mark an order paid.
- **011 — Account:** Supabase sign-in, registration, email confirmation callback, password recovery/update, profile name editing, account dashboard and customer-owned order details.
- **012 — Editorial/information:** journal index and article routes, DB-backed published journal entries, lookbook, about, contact, shipping, returns, size guide, FAQ, privacy and terms layouts.
- **013 — Admin:** separate admin workspace, server-side role checks, product create/edit/delete, order status updates, customer profile name correction, brand/category/collection/journal/inventory/content/settings management and newsletter subscriber removal. Actions use an explicit table allowlist and Supabase RLS.
- **014 — Static/source QA:** all 79 TypeScript/TSX files passed a TypeScript transpilation syntax pass; route inventory and literal asset references were inspected; ZIP integrity is checked at packaging time.

## Configuration required

1. Copy `.env.example` to `.env.local` and enter a dedicated Supabase project URL and anon key.
2. Apply `supabase/migrations/0001_outform_schema.sql` and `supabase/migrations/0002_customer_addresses.sql` to that dedicated project.
3. Run `supabase/seed.sql` to create the starter 100-product catalogue, ten brands, six categories, four collections, inventory rows and three journal stories.
4. Promote the intended administrator profile to `role = 'admin'` using the Supabase SQL editor. Do not expose a service-role key in the browser.
5. Configure the Supabase Auth site URL and redirect allow-list to include the deployed domain and `/auth/callback`.
6. Replace draft legal, shipping, returns, contact and size information with verified operating-business details before live commerce.

## Important operational boundaries

- Checkout is deliberately a **demo flow**. It stores a local demo reference and does not create a database order or process payment.
- Cart and wishlist are browser-local in this edition; they are not synchronised between devices or accounts.
- Customer account order history reads Supabase orders when present. No order is created by demo checkout.
- Product, brand, category, collection and journal content is sourced from Supabase when configured; bundled editorial/catalogue data is the fallback when Supabase is not configured or has no seeded rows.
- Content/settings CRUD stores JSON values in `site_settings`; a future content-publishing layer can bind selected keys to additional storefront modules.
- Inventory CRUD is available and product size selectors reflect inventory availability. Seed stock is demonstration data (5 units per size) and must be replaced with verified stock. Stock is not reserved or decremented by the demo cart/checkout.
- Admin user deletion is intentionally not exposed: removing an Auth identity requires a trusted server-side Auth Admin workflow, not an anon-key table delete.
- The included product photographs and model mapping are supplied catalogue assets; exact model/colourway and commercial availability still require owner verification.

## Verification status

The project source passed a syntax-only TypeScript transpilation check. A dependency installation attempt timed out because the package registry was not reachable from the build environment. Therefore a full `next build`, ESLint run, TypeScript semantic check, browser/mobile visual test, live Supabase RLS test and end-to-end test are **not claimed**. Run `npm install`, `npm run typecheck`, `npm run lint` and `npm run build` on the user's network-enabled machine before deployment.
