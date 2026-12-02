# Kicks and Co. — Reference-led visual implementation

This rotation is a genuine visual-system pass based on the 11 images in the user's `sneaker design.zip` reference pack. It changes the rendered visual language, not only the navigation or font declarations.

## Reference patterns translated into Kicks and Co.

| Reference pattern | Kicks and Co. implementation |
|---|---|
| Large desktop sneaker campaign with bold copy, oversized product image and coloured geometry | Homepage hero now uses a sneaker-specific, softly tinted campaign field, layered circular geometry, dotted texture, oversized editorial type, product image shadow, floating product caption and a selectable five-pair rail. |
| White/ivory commerce layouts with red campaign accents | Homepage campaign feature uses an ivory/white editorial panel with a red accent, contrasting with the darker culture-statistics panel. |
| Rounded mobile sneaker app cards and compact product controls | Product cards, category tiles, filters, size controls, save actions and form surfaces use consistent rounded, touch-friendly controls and bright product stages. |
| Product detail app screens with large product image and clear buy controls | Product detail uses a large image-led gallery stage and a distinct purchase panel, with clear size selection, save action, trust notes and a sticky mobile purchase bar. |
| App-style bottom navigation | Existing five-item mobile dock is retained and visually aligned to the new white/graphite/blue interface. |
| Distinct desktop/mobile compositions | Mobile hero becomes a vertically composed campaign with the sneaker image beneath the copy and a horizontal five-pair selector; product grids and detail layouts reflow for touch screens. |

## Colour behaviour

The base store uses paper white, ivory, graphite/navy and electric blue. Campaign accents remain restrained. The homepage hero uses the selected sneaker's colour as the theme source:

- Jordan: crimson
- adidas: cobalt blue
- Puma: volt/lime
- Salomon: graphite
- ASICS: orange

The selected colour is used across the background tint, decorative rings, hero accent, selected sneaker control and CTA hover state. The surrounding UI remains neutral so the page does not become a multi-colour interface.

## Typography (superseded by final consolidation)

- Barlow Condensed — display and wordmark hierarchy (final consolidation); DM Sans — body/UI; Instrument Serif — editorial accent; IBM Plex Mono — metadata
- DM Sans — body copy and interface text
- Instrument Serif — selected editorial emphasis
- IBM Plex Mono — compact labels, metadata and controls

## Files changed in this rotation

- `app/globals.css` — global visual tokens and desktop/mobile visual treatment across the homepage, catalogue, product detail, account, cart and checkout.
- `components/storefront.tsx` — refined the five sneaker theme values so each selected shoe drives a coherent, readable campaign palette.

The patch also carries forward the earlier Kicks and Co. correction files from `Kicks and Co.-REFERENCE-DESIGN-PATCH.zip`, so it can be installed as one consolidated patch on the original Kicks and Co. project.

## Scope and verification

This patch does not replace the application architecture, catalogue, Supabase schema, routes, product data or admin workflows. It changes presentation and selected homepage theme values. A production build and visual browser pass still need to be run in the user's local environment after installation, using their existing dependencies and environment variables.
