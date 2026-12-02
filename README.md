# Kicks and Co. — Find Your Next Form.

> **Premium rebuild (campaign layer + admin workspace).** See `docs/HANDOVER-PREMIUM-REBUILD.md` for what changed, `docs/ASSET-AUDIT.md` for image findings, and the *Verification status* section there before deploying.

## Run locally (Windows / macOS / Linux)

1. Node.js 20.9+ (22 recommended).
2. `npm install` (Windows PowerShell: `npm.cmd install`).
3. `npm run dev` and open http://localhost:3000. **No `.env.local` is required**: without Supabase the store uses the bundled 100-product catalogue and `/admin` opens the demo workspace.
4. Before shipping: `npm run typecheck`, `npm run lint`, `npm run build`.

Optional: copy `.env.example` to `.env.local` to enable Supabase (persistent catalogue, auth, role-protected admin) and social links in the footer.

## Start locally

1. Use Node.js 20.9+ (Node 22 recommended).
2. Run `npm.cmd install`.
3. Copy `.env.example` to `.env.local` and configure Supabase.
4. Apply `supabase/migrations/0001_outform_schema.sql` and `supabase/migrations/0002_customer_addresses.sql`, then run `supabase/seed.sql` in a dedicated Supabase project.
5. Run `npm.cmd run dev` and open `http://localhost:3000`.

## Design system

Typography is now bundled locally in `public/fonts` (all SIL OFL): Anton (campaign display), DM Sans (interface/body), Archivo Black (poster wordmarks), Poppins (friendly category headline) and Crimson Text Italic (editorial accent). The earlier CSS referenced fonts that were never shipped, so the browser silently fell back to system fonts. The original Kicks and Co. mark is in `public/brand/kicks-mark.svg`.

The homepage includes the five-sneaker colourway hero, an interactive nine-silhouette Fresh for the Rotation presentation, Current Edit, Modern Rotation, Product Anatomy and editorial discovery sections. The dedicated `/collaborations` route is an editorial culture page and does not claim official partnerships.

## Main routes

- Storefront: `/`, `/shop`, `/new-arrivals`, `/search`, `/categories`, `/categories/[slug]`, `/collaborations`
- Brands: `/brands`, `/brands/[slug]`
- Collections: `/collections`, `/collections/[slug]`
- Products: `/products/[slug]`
- Shopping: `/cart`, `/wishlist`, `/checkout`, `/checkout/success/[orderId]`
- Customer: `/account/login`, `/account/register`, `/account/forgot-password`, `/account/update-password`, `/account`, `/account/profile`, `/account/settings`, `/account/addresses`, `/account/orders`, `/account/orders/[id]`, `/account/wishlist`
- Editorial/support: `/journal`, `/journal/[slug]`, `/lookbook`, `/about`, `/contact`, `/shipping`, `/returns`, `/size-guide`, `/faq`, `/privacy`, `/terms`
- Admin: `/admin` and its management modules

## Admin access

Admin routes are protected by middleware and server-side role checks. Promote the intended profile to `role='admin'` in Supabase after creating its account. RLS policies are included in the migration. Keep any service-role key server-only.

## Demo checkout

Checkout is intentionally a demonstration flow. It collects delivery/contact fields for the local confirmation experience but does not collect card data, charge a payment method, create a database order, reserve stock or mark an order as paid.

## QA and launch

See `docs/MASTER-PROMPT-COVERAGE.md` for the exact implemented scope and remaining production requirements.

See `docs/ROTATIONS-006-014-DELIVERY.md`, `docs/01-Kicks and Co.-COMPLETE-CONTENT-BIBLE.md` and `docs/Kicks and Co.-CONTENT-MASTER.md`. Run `npm.cmd run typecheck`, `npm.cmd run lint` and `npm.cmd run build` before deployment. Verify product images/model mapping, prices, inventory, legal terms and Supabase RLS with separate customer and admin accounts.
