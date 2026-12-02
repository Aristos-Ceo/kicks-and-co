# Kicks and Co. — Final Master Prompt Coverage

This replacement patch is based on the owner-designated latest source archive `Kicks and Co.-Complete-Edition (3).zip` and latest brief `Pasted text(3).txt`. It preserves the existing Next.js/Supabase application and implements the approved visual and ecommerce scope as an overlay patch.

## Owner-specific decisions applied

- Public primary navigation contains exactly **HOME, SHOP, CATEGORIES, BRANDS, COLLECTIONS**.
- The old announcement/ticker strip is removed.
- Categories and brands share a discovery gateway and cross-link, while remaining separate destinations in the primary navigation.
- Collaboration, Journal and Lookbook are not promoted in the primary navigation, homepage or footer. Existing routes are retained for compatibility rather than deleted.
- The standalone homepage newsletter and journal-promotion blocks are removed. Newsletter signup is in the shared footer.
- The homepage intro loader is a white floating-sneaker experience set to approximately three seconds, with skip and reduced-motion handling, following the latest owner brief.
- The homepage product-anatomy artwork is a concept visual. Its accompanying copy explicitly says that materials/performance details are not verified manufacturer specifications.

## Coverage matrix

| Prompt area | Implementation in this patch | Status |
|---|---|---|
| Shared public navigation | One shared frosted-glass header on storefront/public routes; five primary links; active route; search/account/wishlist/bag utilities; five-item mobile dock with live counts | Implemented; browser QA pending |
| Ticker removal | Removed from shared chrome and homepage | Implemented |
| White intro loader | Three floating sneaker images, wordmark, progress, skip action, session-level display, reduced-motion handling | Implemented; browser QA pending |
| Delayed-route loader | Shared white floating-sneaker route loading screen via App Router loading boundary | Implemented; browser QA pending |
| Five-colourway hero | Five real product destinations, image/background/copy/accent/price/CTA/selector changes | Implemented; browser QA pending |
| Fresh for the Rotation | Nine product silhouettes, actual catalogue prices and descriptions, touch-friendly selector, automatic two-second rotation and product-derived background palette | Implemented; browser QA pending |
| Current Edit | Large editorial image/text composition with route into new arrivals | Implemented |
| Modern Rotation | Three requested products, actual catalogue prices, wishlist and size-aware add-to-bag controls, product detail links | Implemented; browser QA pending |
| Product anatomy | New white/cobalt concept artwork with six circular callouts, leader lines and a non-specification disclaimer | Implemented |
| Point of View | Editorial composition with the 10 / 100 / 06 metrics, orbital geometry and explanatory copy | Implemented |
| Collections gallery | Four image-led collections with distinct frames and links; all four remain visible on mobile | Implemented; browser QA pending |
| Brand directory | Ten existing brand campaign images in an asymmetric directory | Implemented; browser QA pending |
| Category discovery | Six category image tiles and cross-discovery to brands | Implemented; browser QA pending |
| Homepage campaign feature | Editorial campaign panel replaces the standalone Journal promotion | Implemented |
| Newsletter/footer | Newsletter moved to shared compact footer; shop/help/account/legal links and a clearly marked social placeholder | Implemented |
| Shop catalogue | All 100 catalogue records remain accessible; category-grouped results, 3-column desktop grid, 2-column mobile grid, progressive loading | Implemented; browser QA pending |
| Shop filters | Brand, category, EU size, price, new/featured; colour and availability only appear when actual product data supports them | Implemented; browser QA pending |
| Search and sorting | Search, featured/price/name sorting, counts, reset, empty state and show-more | Implemented; browser QA pending |
| New arrivals | Existing dedicated route and data-backed new-only catalogue retained | Preserved; browser QA pending |
| Category pages | Existing distinct category pages retained, with catalogue, cross-links to brands and collections | Implemented; browser QA pending |
| Brand pages | Existing distinct brand pages retained, with catalogue and cross-discovery | Implemented; browser QA pending |
| Collection pages | Four distinct collection destinations and curated catalogue views retained | Preserved; browser QA pending |
| Product detail | One supplied view, size selection, stock-aware disable state where stock exists, quantity, bag, wishlist, delivery/returns disclosure, related and recently viewed products | Implemented; browser QA pending |
| Cart | Quantity changes, remove, save-for-later, totals and explicit demo/shipping disclosure | Implemented; browser QA pending |
| Wishlist | Guest browser persistence; signed-in Supabase sync and guest merge actions using existing `wishlist_items` table/RLS | Implemented; live Supabase QA pending |
| Checkout | Existing unpaid demo flow retained; no card/bank details collected | Preserved; browser QA pending |
| Authentication | Shared split editorial/form composition; existing Supabase email/password flows; resend-verification action completed; no fake OAuth buttons | Implemented; live Supabase QA pending |
| Customer account | Existing account, address and order routes preserved | Preserved; live Supabase QA pending |
| Admin | Existing admin routes, role checks, CRUD foundation and Supabase RLS preserved; dynamic action typing cleaned up | Preserved; live Supabase QA pending |
| Size guide | Measurement tool, general EU reference, instructions and explicit sizing caveat | Implemented; browser QA pending |
| Responsive system | Dedicated mobile menu/dock, filter drawer, two-column product grid, mobile product purchase bar above dock, safe-area spacing | Implemented; viewport QA pending |
| Typography | CSS references the requested `Sneakers Max 100` and `Sentino` families with legal system fallbacks | Partial: licensed webfont files were not supplied |
| Technical hygiene | TypeScript and ESLint cleanup; shared CSS system layer; metadata and existing routes retained | Implemented; build/browser verification pending |

## Asset verification

- Catalogue records: **100**.
- Catalogue image paths: **100 unique paths**.
- Missing catalogue image files: **0**.
- Genuine alpha-channel product PNGs mapped in the catalogue: **9** (all inspected as RGBA with alpha range 0–255).
- Static local `/assets/...` references in application code: **48 checked; 0 missing**.
- Required homepage assets checked: five hero images, three loader images, six category images, four collection images, ten brand images, two campaign images and the new product-anatomy artwork; all exist.
- Lifestyle/editorial photography is not background-removed.

## Automated checks actually completed

- `npm run typecheck` — passed (`tsc --noEmit`).
- ESLint — passed with no errors or warnings using `node node_modules/eslint/bin/eslint.js .`.
- PostCSS parsing — passed for `app/globals.css` and `app/outform-redesign.css`.
- Static asset-reference audit — passed (zero missing static references).
- Catalogue image audit — passed (100 records, 100 unique existing image paths).

## Checks not claimed as passed

- A production `next build` could not complete in the Linux build workspace: the supplied dependency tree contains `@next/swc-win32-x64-msvc`, while this workspace requires `@next/swc-linux-x64-gnu`; the environment could not download the Linux binary because network/DNS access was unavailable. This is an environment/platform limitation, not a successful build result.
- Browser interaction and visual regression testing at 320–1920px was not completed.
- Live Supabase authentication, wishlist RLS, storage uploads, admin CRUD and database-backed ordering were not tested against the owner's Supabase project.
- The requested commercial font files were not present in the supplied archive. The CSS references the requested font family names and falls back safely; the actual licensed WOFF2 files must be supplied by the owner.

Run the Windows checks in `Kicks and Co.-FINAL-PATCH-INSTALL-WINDOWS.txt` before deployment.
