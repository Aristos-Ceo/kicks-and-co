# Kicks and Co. Final Full-Prompt Patch — Exact Manifest

Overlay based on `Kicks and Co.-Complete-Edition (3).zip`. Total: **67 source/documentation files** (56 replacements and 11 additions). No `node_modules`, `.next`, `.git`, `.env` or build cache is included.

## Replaced source files (56)

- `middleware.ts`
- `eslint.config.mjs`
- `postcss.config.mjs`
- `lib/catalog-server.ts`
- `lib/journal-server.ts`
- `app/layout.tsx`
- `app/outform-redesign.css`
- `app/not-found.tsx`
- `app/globals.css`
- `app/loading.tsx`
- `app/error.tsx`
- `components/site-chrome.tsx`
- `components/product-detail.tsx`
- `components/cart-view.tsx`
- `components/order-confirmation-view.tsx`
- `components/contact-form.tsx`
- `components/brand-experience.tsx`
- `components/storefront.tsx`
- `components/admin-data.tsx`
- `components/catalog-view.tsx`
- `components/recently-viewed.tsx`
- `components/wishlist-view.tsx`
- `components/page-shell.tsx`
- `components/auth-form.tsx`
- `components/product-card.tsx`
- `components/intro-loader.tsx`
- `components/collection-experience.tsx`
- `components/fresh-rotation.tsx`
- `components/scroll-effects.tsx`
- `components/checkout-form.tsx`
- `app/wishlist/page.tsx`
- `app/collaborations/page.tsx`
- `app/new-arrivals/page.tsx`
- `app/brands/page.tsx`
- `app/account/page.tsx`
- `app/journal/page.tsx`
- `app/faq/page.tsx`
- `app/categories/page.tsx`
- `app/contact/page.tsx`
- `app/size-guide/page.tsx`
- `app/actions/auth.ts`
- `app/actions/admin.ts`
- `app/actions/wishlist.ts`
- `app/actions/newsletter.ts`
- `app/privacy/page.tsx`
- `app/shop/page.tsx`
- `app/newsletter/unsubscribe/page.tsx`
- `app/auth/callback/route.ts`
- `app/categories/[slug]/page.tsx`
- `app/account/login/page.tsx`
- `app/account/forgot-password/page.tsx`
- `app/account/register/page.tsx`
- `app/products/[slug]/page.tsx`
- `app/admin/messages/page.tsx`
- `app/admin/products/new/page.tsx`
- `lib/supabase/server.ts`

## New files (11)

- `docs/Kicks and Co.-FINAL-PROMPT-COVERAGE.md`
- `docs/Kicks and Co.-FINAL-PATCH-INSTALL-WINDOWS.txt`
- `docs/Kicks and Co.-FINAL-PATCH-MANIFEST.md`
- `components/route-loading-screen.tsx`
- `components/auth-page.tsx`
- `components/modern-rotation-card.tsx`
- `components/wishlist-sync.tsx`
- `components/discovery-switch.tsx`
- `components/size-guide-experience.tsx`
- `public/assets/product-anatomy-white-cobalt.png`
- `public/fonts/README.txt`

## Notes

- All paths are relative to the extracted `Kicks and Co.-Complete-Edition` project root.
- Copy the contents of the patch's `Kicks and Co.-Complete-Edition` folder into the matching source root, preserving directories.
- The original source assets, database migrations, package files and other unmodified routes remain in the latest source archive and are intentionally not duplicated in this overlay.
- For the installation and rollback sequence, read `Kicks and Co.-FINAL-PATCH-INSTALL-WINDOWS.txt`.
