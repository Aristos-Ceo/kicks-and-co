# Kicks and Co. change log — complete replacement

## Final experience pass

- Preserved the original five-option interactive homepage sneaker hero and made the active campaign label the large headline.
- Preserved the three-hovering-sneaker intro and progress bar, with a dedicated wordmark band and reduced-motion/session/skip behaviour.
- Retained the nine-sneaker Fresh for the Rotation switcher with two-second auto-advance and product-matched backgrounds.
- Reworked the shop feature hero into a large selected-product feature and three selectable companion product cards.
- Kept the shop full-width, filterable and unpaginated; all matching products render without a Show More button.
- Expanded the shared glass navigation to the authentication views, retaining the five requested primary links.
- Kept newsletter signup in the footer and made its presentation compact.
- Ensured partially populated Supabase product data is supplemented by the supplied catalogue so missing catalogue slugs remain browseable.
- Preserved the existing Supabase/auth/admin/cart/wishlist/checkout foundation and all public assets.

See `docs/Kicks and Co.-FINAL-REPLACEMENT-DELIVERY.md` for verification and known limitations.

## Premium rebuild
- New campaign layer (`app/outform-campaign.css`), bundled OFL fonts, 115 shoe cutouts, per-product colours.
- Redesigned: loader (white, 3 s), homepage five-sneaker hero, category / collection / brand / product pages, footer.
- Admin demo workspace when Supabase is not configured; middleware no longer redirects `/admin` in that case.
- Catalogue image corrections for Nike Dunk Low and Converse/Vans models.
