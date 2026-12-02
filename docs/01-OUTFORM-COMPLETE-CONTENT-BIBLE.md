# KICKS AND CO. — COMPLETE WEBSITE CONTENT BIBLE & EXPERIENCE SPECIFICATION

**Version:** 1.0 · **Purpose:** canonical content source for the complete Kicks and Co. ecommerce experience  
**Brand:** Kicks and Co. · **Tagline:** FIND YOUR NEXT FORM.  
**Positioning:** A considered selection of sneakers. A culture shaped by movement. A rotation that never stands still.

> This document defines the complete copy, section hierarchy, customer journeys, page content and functional states for the website. The companion file `00-EXISTING-100-PRODUCT-COPY-AND-CANONICAL-CONTENT.md` preserves the existing long-form copy for all 100 catalogue products, brand introductions, collections, journal stories and existing policy drafts. Treat both files as one canonical content system.

---

# 1. BRAND FOUNDATION

## 1.1 What Kicks and Co. is

Kicks and Co. is an independent sneaker destination for people who see footwear as part of how they move through the world. It brings together court heritage, running references, everyday icons, skate culture, outdoor design and modern performance silhouettes in one considered rotation.

Kicks and Co. is not a hype-resale marketplace and must not make unsupported claims about exclusivity, authenticity guarantees, official brand partnerships, limited stock or manufacturer performance. It is a curated retail concept with a clear editorial point of view.

## 1.2 Brand promise

**Find a pair that feels like you.** Kicks and Co. makes it easier to discover sneakers through silhouette, movement, culture and personal style—not just a wall of product thumbnails.

## 1.3 Brand pillars

1. **FORM —** shape, proportion, material and the visual language of a sneaker.
2. **MOVEMENT —** the court, the road, the city, the trail and everyday life.
3. **CULTURE —** the communities and references that give silhouettes meaning.
4. **ROTATION —** personal choice, repeat wear and the evolving relationship between a person and their pairs.

## 1.4 Voice and writing rules

- Confident, editorial, precise, fashion-aware and youthful without sounding childish.
- Premium but never self-important; concise in interface copy and more expansive in editorial features.
- Avoid generic AI phrases such as “step into the future”, “elevate your style”, “unleash your potential”, “where fashion meets function”, “game changer”, “redefine your look” and repeated “crafted for…” constructions.
- Do not use fake watermark labels, fake design-studio credits, meaningless “AI generated” microcopy, random issue numbers or decorative pseudo-technical words that do not help the shopper.
- Never invent manufacturer specifications, material composition, cushioning technology, waterproofing, fit advice, sustainability claims, stock counts, shipping promises, reviews or customer testimonials.
- Distinguish editorial styling guidance from verified product facts.
- Use “sneaker” consistently in customer-facing copy; use “trainer” only when it is part of a product's official naming or editorial context.

## 1.5 Core brand copy

**Primary tagline:** FIND YOUR NEXT FORM.  
**Secondary line:** A considered selection of sneakers. A culture shaped by movement. A rotation that never stands still.  
**Short descriptor:** Independent sneaker culture.  
**Brand statement:** Kicks and Co. brings together the silhouettes, stories and ideas that shape the modern sneaker rotation. From familiar icons to technical forms, every pair has a point of view. Find the one that feels like yours.

---

# 2. GLOBAL DESIGN AND CONTENT RULES

## 2.1 One coherent system across every route

Every public page, account screen, checkout screen and admin screen must belong to the same Kicks and Co. design system. The frosted-glass navbar, rounded controls, considered typography, image treatment, spacing rhythm, colour tokens, borders and motion language must remain consistent. Individual pages can have different compositions, but must never look like unrelated templates.

- **Navigation:** floating or sticky frosted-glass panel; translucent ivory/white surface on light backgrounds and controlled dark-glass variant over dark imagery; backdrop blur; fine border; soft shadow; accessible contrast.
- **Product imagery:** use actual product assets from the catalogue. Prefer transparent PNG/WebP cutouts where supplied; preserve original colour and detail. If source is a JPG with a background, do not pretend CSS removes it—use the original image with a designed image stage or create a real transparent cutout only where quality permits.
- **Buttons:** rounded corners throughout, consistent heights, focus rings, hover states and disabled states. Primary, secondary, quiet and destructive variants must be defined once.
- **Cards:** rounded but not repetitive; use editorial variation and image-led layouts rather than identical generic tiles on every page.
- **Glassmorphism:** apply where it improves hierarchy—navbar, floating product controls, quick-view panels, filters, selected size controls, account side panels. Do not put a glass panel behind every paragraph.
- **Colour:** retain Kicks and Co.'s core palette: deep navy, electric blue, ivory, graphite and restrained red. Product colourways can influence their own product stage or campaign, not recolour the whole website.
- **Typography:** replace the font family that reads as cramped or AI-generic. Use a readable modern grotesk for body and UI (e.g. Satoshi/Manrope/Inter), a more characterful but readable display face (e.g. General Sans/Space Grotesk/Neue Montreal-style alternative) and optional restrained serif accent for editorial emphasis. Do not use an ultra-condensed face for long headings. Use deliberate tracking, comfortable line-height and strong typographic hierarchy. Verify fonts are licensed/available and provide fallbacks.
- **Spacing:** consistent 4/8pt spacing scale; generous section rhythm; no text touching image edges; headings must wrap intentionally; use max-widths for body copy.
- **Motion:** Motion for React for interface transitions and micro-interactions; GSAP + ScrollTrigger for selected editorial reveals and pinned storytelling only. Use motion sparingly, respect reduced-motion and avoid scroll-jacking.

## 2.2 Global navigation copy

Primary: **SHOP · NEW ARRIVALS · BRANDS · COLLECTIONS · JOURNAL**  
Secondary utility: **SEARCH · ACCOUNT · SAVED · BAG**  
Mobile: compact logo, search, bag and accessible menu trigger. Menu panel includes all primary routes and account utilities.  
Search placeholder: **Search sneakers, brands, silhouettes…**  
Cart label: **YOUR BAG**  
Wishlist label: **SAVED PAIRS**  
Account label: **YOUR ACCOUNT**

## 2.3 Global footer copy

**Headline:** FIND YOUR NEXT FORM.  
**Body:** A considered selection of sneakers. A culture shaped by movement. A rotation that never stands still.  
**Explore:** Shop all · New arrivals · Brands · Collections · Journal · Lookbook  
**Help:** Contact · Shipping · Returns & exchanges · Size guide · FAQs  
**Account:** Sign in · Create account · Your orders · Saved pairs  
**Newsletter heading:** STAY IN THE ROTATION.  
**Newsletter body:** New arrivals, considered edits and stories from the world of sneakers. No noise. Just the things worth seeing.  
**Email placeholder:** Your email address  
**CTA:** JOIN THE ROTATION  
**Consent:** By subscribing, you agree to receive Kicks and Co. email updates. You can unsubscribe at any time.  
**Legal line:** © Kicks and Co. All rights reserved. Prices, availability and delivery information are shown at checkout where configured.

## 2.4 Shared utility and feedback copy

- Loading: **PREPARING YOUR ROTATION…**
- Generic error: **Something interrupted the rotation. Please try again.**
- Network error: **We couldn't reach the store. Check your connection and try again.**
- Success: **You're all set.**
- Save: **SAVE PAIR** / saved: **SAVED**
- Remove: **REMOVE**
- Add: **ADD TO BAG** / adding: **ADDING…** / added: **ADDED TO BAG**
- Out of stock: **CURRENTLY UNAVAILABLE**
- No results: **NO MATCHES THIS TIME.** / **Try another search or clear a filter.**
- Form required: **This field is required.**
- Invalid email: **Enter a valid email address.**
- Generic CTA: **EXPLORE THE ROTATION**

---

# 3. COMPLETE PUBLIC WEBSITE — PAGE-BY-PAGE CONTENT

# 3.1 INTRO / LOADING EXPERIENCE (`/` first visit)

**Wordmark:** Kicks and Co.  
**Descriptor:** INDEPENDENT SNEAKER CULTURE  
**Main line:** FORM IN MOTION.  
**Progress copy:** PREPARING YOUR ROTATION  
**Skip:** SKIP INTRO

The intro is a short brand moment, not a mandatory gate. Keep it around 3–5 seconds maximum, skip on interaction, respect reduced-motion and do not replay on every route navigation. On mobile, use a lightweight composition and avoid heavy video or fragile 3D dependencies.

# 3.2 HOMEPAGE (`/`)

The homepage should feel like a long-form editorial storefront, not a stack of generic ecommerce sections. It should establish the brand, help the visitor discover products, introduce the culture, and guide them into the catalogue.

### Section A — Interactive hero
**Eyebrow:** THE NEW ROTATION / 001  
**Headline:** FIND YOUR NEXT FORM.  
**Body:** Sneakers that move with your style, your pace and your perspective. Explore court icons, technical runners, everyday essentials and silhouettes with a story to tell.  
**Primary CTA:** EXPLORE THE SHOP  
**Secondary CTA:** DISCOVER THE EDIT  
**Scroll cue:** KEEP MOVING

Five sneaker options must be visibly represented in the hero composition: one dominant selected sneaker and four real, visible alternatives—not merely colour dots. Selecting a sneaker updates the main product image, product name, description, colour atmosphere, contrast, accent graphics and destination link. Keep the transition fluid. Colourway changes are confined to the hero. Product descriptions should be legible and prominent. Use actual transparent cutouts where available; otherwise create an intentional image stage around the source image.

### Section B — Brand signal / logo rail
**Eyebrow:** THE LINE-UP  
**Heading:** TEN LABELS. DIFFERENT POINTS OF VIEW.  
**Body:** From court heritage to technical running, explore the names shaping the modern rotation.  
**CTA:** VIEW ALL BRANDS

Show real brand wordmarks/logos only where supplied or lawfully available. A text wordmark is preferable to a fabricated logo. Use a restrained horizontal rail with a purposeful hover state.

### Section C — Category discovery
**Eyebrow:** FIND YOUR MOVEMENT / 01  
**Heading:** WHAT MOVES YOU?  
**Intro:** Start with the way you move. Explore the silhouettes, references and everyday forms that fit your world.  
- **LIFESTYLE:** Everyday silhouettes for the rhythm of the day. Easy to wear, easy to make your own.
- **RUNNING:** Performance-minded forms, technical layers and movement-led design.
- **BASKETBALL:** Court heritage, expressive profiles and icons that moved beyond the game.
- **CLASSICS:** Familiar shapes with a permanent place in the rotation.
- **OUTDOOR:** Utility-led forms and trail references for routes beyond the expected.
- **SKATE:** Skate-rooted silhouettes, durable attitude and individual expression.
**CTA:** EXPLORE ALL CATEGORIES

### Section D — New arrivals
**Eyebrow:** JUST LANDED / 02  
**Heading:** FRESH FOR THE ROTATION.  
**Intro:** New silhouettes, familiar favourites and the pairs worth a closer look. Meet the latest additions to the Kicks and Co. edit.  
**CTA:** VIEW ALL NEW ARRIVALS
Card labels: NEW IN · BRAND · PRODUCT NAME · PRICE · VIEW DETAILS · SAVE PAIR. Never invent “low stock” or “selling fast” labels without live inventory evidence.

### Section E — Editorial campaign
**Eyebrow:** A POINT OF VIEW / Kicks and Co. 001  
**Heading:** MORE THAN SHOES.  
**Body:** A movement. A lifestyle. A new rotation. We look beyond the silhouette to the people, places and ideas that give sneaker culture its rhythm.  
**Supporting line:** The right pair can change the shape of an outfit. The right story can change how you see it.  
**CTA:** READ THE JOURNAL

Use the supplied editorial campaign image and build an immersive editorial composition: image crop, oversized but readable typography, image captions, floating glass details and a supporting text column. Do not flatten it into a generic two-column banner.

### Section F — Kicks and Co. index / brand data story
**Eyebrow:** THE Kicks and Co. POINT OF VIEW  
**Heading:** NOT JUST A PAIR. A WHOLE PERSPECTIVE.  
**Intro:** A rotation is personal. It changes with the day, the place and the version of yourself you want to put forward. Kicks and Co. brings different sneaker worlds into one considered edit.  
**10 — SELECTED LABELS:** A considered selection across sport, street, court and outdoor culture.  
**100 — CURATED SILHOUETTES:** A catalogue built to give different styles and routines room to move.  
**06 — WAYS TO MOVE:** Six starting points for exploring the rotation.  
**Closing line:** Your rotation doesn't need a rulebook. Start with what feels right.  
**CTA:** EXPLORE THE EDIT

Visualise the numbers with tasteful animated rings, data markers and fine lines. The graphics are illustrative brand storytelling, not fabricated sales analytics.

### Section G — Nine-pair spotlight
**Eyebrow:** OBJECTS IN MOTION / 03  
**Heading:** NINE FOR THE NOW.  
**Intro:** Different origins. Different proportions. One shared place in the rotation. Explore nine silhouettes selected for the way they move between sport, culture and everyday style.  
**CTA:** EXPLORE ALL SNEAKERS

Desktop must be a deliberate 3 × 3 composition, not nine identical template cards. Each tile uses an actual product image, brand, product name, price and working product link. Use varied image scale, image stage, annotation and surface treatment while maintaining the 3-column/3-row structure. Tablet 2 columns; mobile art-directed 1–2 columns.

### Section H — Curated collections
**Eyebrow:** THE Kicks and Co. INDEX / 04  
**Heading:** FIND YOUR FREQUENCY.  
**Intro:** Four edits. Four ways into the rotation. Each collection brings together silhouettes with a shared mood, purpose or point of view.  
- **THE DAILY ROTATION:** The pairs you reach for without overthinking. Familiar forms, versatile proportions and everyday ease.
- **COURT CULTURE:** Basketball roots, terrace references and court-born icons with presence beyond the game.
- **OFF THE GRID:** Technical runners, outdoor influences and utility-led forms for movement beyond the expected.
- **THE CLASSICS:** The silhouettes that keep finding their way back into the conversation.
**CTA:** EXPLORE ALL COLLECTIONS

### Section I — Featured brands
**Eyebrow:** THE LINE-UP / 10 LABELS  
**Heading:** THE NAMES THAT SHAPE THE GAME.  
**Intro:** Ten distinct points of view. From court heritage and terrace culture to technical running and outdoor design, explore the labels shaping the modern sneaker rotation.  
**CTA:** DISCOVER ALL BRANDS

Feature all ten brands with real product imagery or available logos/wordmarks. Use an asymmetric editorial directory with a featured brand panel and supporting panels. Avoid ten identical logo-only cards.

### Section J — Journal preview
**Eyebrow:** CULTURE NOTES / 05  
**Heading:** MORE THAN WHAT'S ON YOUR FEET.  
**Intro:** Stories, perspectives and observations from the world of sneaker culture. Read about the silhouettes, communities and ideas that keep the rotation moving.  
**CTA:** READ THE JOURNAL

Feature three editorial stories with cover image, category, reading time, headline, excerpt and article link. No fake author credentials or publication dates.

### Section K — Newsletter
**Eyebrow:** STAY CONNECTED  
**Heading:** STAY IN THE ROTATION.  
**Body:** New arrivals, considered edits and stories from the world of sneakers. No noise. Just the things worth seeing.  
**Field:** YOUR EMAIL ADDRESS  
**CTA:** JOIN THE ROTATION  
**Consent:** By subscribing, you agree to receive Kicks and Co. email updates. You can unsubscribe at any time.  
**Success:** YOU'RE ON THE LIST. The next rotation update will find its way to your inbox.  
**Duplicate:** THIS EMAIL IS ALREADY IN THE ROTATION.

### Section L — Footer
Use the global footer system. Include newsletter, explore links, help links, account links, social links only when real accounts are configured, and legal links. Never show invented social handles.

# 3.3 SHOP / ALL PRODUCTS (`/shop`)

**Eyebrow:** THE FULL ROTATION / 100 SILHOUETTES  
**H1:** FIND THE PAIR THAT FITS YOUR POINT OF VIEW.  
**Intro:** Explore the full Kicks and Co. edit. Move between familiar icons, court references, technical runners, everyday essentials and silhouettes that take a different route. Filter by brand, category, size, colour and price to make the rotation yours.  
**Search placeholder:** Search by model, brand or silhouette  
**Sort:** FEATURED · NEWEST · PRICE: LOW TO HIGH · PRICE: HIGH TO LOW · NAME  
**Filters:** BRAND · CATEGORY · SIZE · COLOUR · PRICE  
**Results label:** SHOWING {count} PAIRS  
**Clear filters:** CLEAR ALL  
**No results:** NOTHING IN THIS FILTER. Try widening your selection or clearing one of the filters.  
**Load more:** SHOW MORE PAIRS

Shop page content sections: editorial intro; category/brand shortcut rail; filter and sort bar; product grid; optional editorial callout after the first product rows; pagination or load-more; recently viewed products; newsletter; footer. Filters must work against actual catalogue data and preserve state in URL query parameters where practical. Mobile filters open in a bottom sheet or side drawer with clear Apply and Reset actions.

# 3.4 NEW ARRIVALS (`/new-arrivals`)

**Eyebrow:** THE LATEST / UPDATED ROTATION  
**H1:** NEW TO THE LINE-UP.  
**Intro:** The latest additions to the Kicks and Co. catalogue, gathered in one place. Explore new silhouettes, fresh colour stories and the pairs just added to the rotation.  
**Subsection:** JUST ADDED · RECENTLY DISCOVERED · NEW SEASON ENERGY  
Use the product `created_at` or an explicit `is_new` field to determine newness. Do not label every product new. If no reliable newness metadata exists, describe this as a curated new-arrivals edit rather than claiming a live drop date.

# 3.5 SEARCH (`/search`)

**H1:** SEARCH THE ROTATION.  
**Intro:** Know the name, have a silhouette in mind or just want to see what turns up? Start typing and explore.  
**Placeholder:** Try “GEL-KAYANO”, “court”, “running” or a brand name  
**Empty prompt:** START WITH A NAME, A BRAND OR A FEELING.  
**Results:** RESULTS FOR “{query}”  
**No match:** NO PAIRS FOUND FOR “{query}”. Try a different spelling, brand or category.  
**Suggestions:** POPULAR BRANDS · EXPLORE CATEGORIES · NEW ARRIVALS

Search across product name, brand, category, description and tags. Provide keyboard accessibility, clear query action and useful empty states.

# 3.6 CATEGORY LANDING (`/categories/[slug]`)

Each category uses a unique editorial introduction, not the same copy with the category name swapped.

- **Lifestyle — heading:** MADE FOR THE EVERYDAY. **Body:** The pairs that move with the day: familiar shapes, easy proportions and a little personality in every step.
- **Running — heading:** BUILT AROUND MOVEMENT. **Body:** Technical references, performance-minded forms and running silhouettes that have found a place in everyday style. Check verified model details before relying on performance claims.
- **Basketball — heading:** COURT ROOTS. CULTURAL REACH. **Body:** Court-born proportions, recognisable heritage and silhouettes that continue to shape sneaker culture.
- **Classics — heading:** ALWAYS IN ROTATION. **Body:** Familiar forms with lasting relevance. The silhouettes people return to, reinterpret and make their own.
- **Outdoor — heading:** TAKE THE LONG WAY. **Body:** Trail references, utility-led details and technical forms for a rotation that moves beyond the expected.
- **Skate — heading:** MADE TO MOVE YOUR WAY. **Body:** Skate culture, everyday utility and silhouettes shaped by individual expression.

Each category page includes category hero image, introduction, relevant brand chips, active filters, product count, grid, category-specific editorial note, related categories and footer. Product assignment must come from verified category metadata, not guessed from image names.

# 3.7 BRANDS DIRECTORY (`/brands`)

**Eyebrow:** THE LINE-UP / 10 LABELS  
**H1:** TEN NAMES. TEN DIFFERENT POINTS OF VIEW.  
**Intro:** Every brand brings its own language to the sneaker conversation. Explore the court icons, running references, everyday classics and technical forms that make up the Kicks and Co. edit.  
**Filter chips:** ALL · COURT & SPORT · RUNNING · EVERYDAY · OUTDOOR · SKATE & CLASSICS  
**CTA:** EXPLORE BRAND

Each brand tile: accurate logo/wordmark if available, actual product image from that brand, brand number, short brand-specific intro, product count derived from active catalogue and a functional link. Do not show made-up product counts.

# 3.8 INDIVIDUAL BRAND PAGES (`/brands/[slug]`)

Every brand page must have a distinct image-led hero, brand-specific editorial copy, brand story panel, featured products, full brand catalogue, relevant categories and related brands. Do not make ten identical pages with a swapped logo.

- **Nike:** “SPORT HERITAGE. EVERYDAY IMPACT.” Body: “A broad edit of court icons, running references and everyday forms. Nike brings sport heritage into a rotation shaped by movement, expression and familiar silhouettes.”
- **adidas:** “TERRACE ROOTS. EVERYDAY REACH.” Body: “From low-profile terrace favourites to court references and modern performance forms, adidas brings a recognisable sporting language into everyday culture.”
- **Jordan:** “COURT HISTORY. CULTURAL PRESENCE.” Body: “Basketball heritage with a voice far beyond the court. Explore expressive silhouettes and recognisable forms rooted in sport and street culture.”
- **New Balance:** “RUNNING HERITAGE. CONSIDERED FORM.” Body: “Layered runners, court-inspired classics and thoughtful proportions meet in an edit built around understated everyday style.”
- **ASICS:** “TECHNICAL ROOTS. CITY PERSPECTIVE.” Body: “Archive-inspired runners and performance-led forms bring a detailed technical language to contemporary everyday dressing.”
- **Puma:** “SPORT HISTORY. A DIFFERENT PACE.” Body: “Motorsport references, terrace silhouettes and expressive performance shapes give Puma a rotation that moves across different worlds.”
- **Salomon:** “OUTDOOR DESIGN. URBAN ROUTES.” Body: “Trail references, utility-led forms and technical silhouettes bring an outdoor point of view to the everyday rotation.”
- **Converse:** “CREATIVE CULTURE. TIMELESS FORM.” Body: “Familiar canvas and court-inspired silhouettes continue to make space for personal interpretation and everyday expression.”
- **Vans:** “SKATE ROOTS. EVERYDAY ATTITUDE.” Body: “Skate silhouettes and uncomplicated everyday forms carry a grounded point of view shaped by utility and self-expression.”
- **HOKA:** “MOVEMENT FIRST. FORM FORWARD.” Body: “Road, trail and everyday silhouettes bring a performance-minded perspective to a rotation shaped by movement.”

# 3.9 COLLECTIONS DIRECTORY (`/collections`)

**Eyebrow:** THE Kicks and Co. INDEX  
**H1:** FOUR EDITS. ONE ROTATION.  
**Intro:** A good rotation is not built around one mood. Explore four collections shaped by different routines, references and ways of moving.

- **THE DAILY ROTATION —** “The pairs you reach for without overthinking. Familiar forms, versatile proportions and everyday ease.” CTA: EXPLORE THE DAILY ROTATION.
- **COURT CULTURE —** “Basketball roots, terrace references and court-born icons with presence beyond the game.” CTA: ENTER COURT CULTURE.
- **OFF THE GRID —** “Technical runners, outdoor influences and utility-led forms for movement beyond the expected.” CTA: GO OFF THE GRID.
- **THE CLASSICS —** “The silhouettes that keep finding their way back into the conversation.” CTA: REVISIT THE CLASSICS.

# 3.10 INDIVIDUAL COLLECTION (`/collections/[slug]`)

Each collection page must have a bespoke art-directed cover, title, editorial introduction, collection rationale, selected product grid, category/brand filters and a related journal story. Explain why each product belongs in the edit. Do not claim the collection is limited edition unless it is truly so.

# 3.11 PRODUCT DETAIL (`/products/[slug]`) — PRIMARY DESIGN REFERENCE

The product detail page is a major conversion experience and must receive a bespoke layout, not a generic product card expanded vertically.

**Breadcrumb:** SHOP / {BRAND} / {PRODUCT NAME}  
**Eyebrow:** {BRAND} · KICKS AND CO. SELECT  
**Product title:** {MODEL NAME}  
**Short description:** use the unique product introduction from the canonical 100-product copy file.  
**Price:** ₦{verified display price}  
**Availability:** AVAILABLE / CURRENTLY UNAVAILABLE, based on real inventory only.  
**Rating:** do not show a rating unless real review data exists.

### Product gallery
Use the supplied product photography for the selected model. Provide a large dominant image stage with thumbnail navigation for available views. If only one genuine image exists, do not fabricate alternate angles. Use a neutral/brand-colour stage with a subtle radial gradient and transparent product cutout where available. Include zoom/lightbox, keyboard controls and image alt text.

### Purchase panel
**Label:** CHOOSE YOUR SIZE  
**Size helper:** Not sure? Use the size guide before choosing.  
**Size guide CTA:** FIND YOUR SIZE  
**Quantity label:** QUANTITY  
**Primary CTA:** ADD TO BAG  
**Secondary CTA:** SAVE PAIR  
**Delivery prompt:** CHECK DELIVERY OPTIONS  
**Confirmation:** ADDED TO YOUR BAG. Your pair is waiting in the bag.

Size selection must use the actual available size list and inventory. Unavailable sizes are disabled and clearly labelled. Do not silently select a size. Add-to-bag is disabled until a valid size is selected where size selection is required.

### Product information panels
**THE DETAILS** — model-specific description and verified facts only.  
**STYLE NOTES** — editorial outfit direction drawn from the canonical product copy.  
**THE ROTATION NOTE** — model-specific paragraph from canonical copy.  
**SIZE & FIT** — only publish fit guidance if verified for that model; otherwise: “Fit can vary by model. Compare your foot measurement with the brand's official size guidance before choosing.”  
**DELIVERY & RETURNS** — link to current configured policy pages; never invent dates or fees.  
**YOU MAY ALSO LIKE** — related products based on brand/category/collection metadata.

### Product page interaction patterns
Use a large gallery on the left and structured purchase information on the right at desktop widths, with a clear sticky purchase summary if it improves usability. Mobile should be a dedicated layout with gallery first, title/price immediately visible, size selection, sticky bottom add-to-bag bar that respects safe areas, and expandable details. This product page takes visual cues from the supplied Figma product-detail references: large hero product photography, thumbnail strip, compact swatches/variant selectors where actual variants exist, strong price hierarchy, clear size controls, prominent CTA and delivery/returns information. Reinterpret these patterns in Kicks and Co.'s own palette and identity rather than importing unrelated branding.

# 3.12 WISHLIST (`/wishlist`)

**Eyebrow:** YOUR PERSONAL EDIT  
**H1:** THE PAIRS YOU'RE KEEPING CLOSE.  
**Intro:** Save the silhouettes you want to come back to. Your saved pairs make it easier to compare, revisit and build your next rotation.  
**Empty heading:** NOTHING SAVED JUST YET.  
**Empty body:** Find a pair that feels like you and save it here for later.  
**CTA:** EXPLORE THE SHOP  
**Item action:** MOVE TO BAG / REMOVE FROM SAVED

Explain whether saved items are browser-local or account-synchronised based on actual implementation. Do not imply cross-device sync unless it is implemented.

# 3.13 CART (`/cart`)

**Eyebrow:** YOUR SELECTION  
**H1:** YOUR BAG. YOUR NEXT FORM.  
**Intro:** Take one more look at your selection before moving to checkout. Check the model, size and quantity for every pair.  
**Columns:** ITEM · SIZE · QUANTITY · PRICE  
**Subtotal:** SUBTOTAL  
**Shipping:** CALCULATED AT CHECKOUT (only if actual shipping calculation exists; otherwise “Shipping details are not configured in this demo.”)  
**Total:** ORDER TOTAL  
**Primary CTA:** CONTINUE TO CHECKOUT  
**Secondary CTA:** KEEP EXPLORING  
**Remove:** REMOVE PAIR  
**Empty heading:** YOUR BAG IS WAITING FOR ITS FIRST PAIR.  
**Empty body:** Explore the rotation and find the pair that belongs in your everyday line-up.  
**CTA:** FIND YOUR NEXT FORM

Cart must persist according to the implemented storage model, validate current prices and availability server-side before order creation, allow quantity and size edits, and clearly show errors if a selected size becomes unavailable.

# 3.14 CHECKOUT (`/checkout`) — DEMO MODE

**Eyebrow:** THE FINAL CHECK  
**H1:** LET'S GET YOUR PAIR READY.  
**Intro:** Confirm your details and review your selection. This Kicks and Co. build uses demonstration checkout only; no card payment is collected.

Sections:
1. **CONTACT DETAILS** — Full name, email address, phone number.
2. **DELIVERY DETAILS** — Address line, city, state/region, postal code where applicable, country, delivery notes (optional). Do not claim shipping is available to an area until configured.
3. **YOUR ORDER** — product image, name, selected size, quantity, unit price, subtotal and total.
4. **ORDER NOTE** — “DEMO CHECKOUT — NO PAYMENT WILL BE COLLECTED. Submitting creates a clearly marked demonstration order only. No payment is taken and no delivery is booked.”
5. **Consent** — required confirmation that details are correct and that this is a demo order.
6. **CTA:** PLACE DEMO ORDER.

Validation messages: “Add your full name.” “Enter a valid email address.” “Enter a phone number we can use to contact you.” “Complete the required delivery fields.” “One or more pairs are no longer available in that size. Review your bag.”

The server must re-read products/prices/inventory and calculate totals; never trust client-submitted prices. If order persistence is configured, save `payment_status = demo_unpaid` and a clearly labelled demo status. Do not create a paid order. Do not ask for card information.

# 3.15 ORDER CONFIRMATION (`/checkout/success/[orderId]`)

**Eyebrow:** ORDER RECEIVED  
**H1:** YOUR ROTATION IS IN MOTION.  
**Body:** Your demonstration order has been recorded. No payment has been taken and no delivery has been booked. This confirmation is for the Kicks and Co. demo experience only.  
**Reference:** DEMO ORDER {reference}  
**CTA 1:** VIEW ORDER DETAILS  
**CTA 2:** BACK TO THE SHOP

Show exact order items, sizes, quantities and totals from the saved order. Clearly display demo/unpaid status. Never fabricate a shipment tracking number or delivery countdown.

# 3.16 ACCOUNT LANDING (`/account`)

If signed out: **YOUR ROTATION STARTS HERE.** “Sign in to keep your saved pairs, review your orders and manage your details in one place.” CTAs: SIGN IN · CREATE ACCOUNT.

If signed in: **GOOD TO SEE YOU, {FIRST NAME}.** “Your pairs, details and order history—ready when you are.” Dashboard cards: PERSONAL DETAILS · SAVED PAIRS · ORDER HISTORY · ACCOUNT SECURITY. Quick links: VIEW ORDERS · EDIT DETAILS · BROWSE THE SHOP.

# 3.17 REGISTER (`/account/register`)

**Eyebrow:** JOIN THE ROTATION  
**H1:** MAKE IT YOURS.  
**Body:** Create an Kicks and Co. account to keep your saved pairs, manage your details and revisit your orders.  
Fields: FULL NAME · EMAIL ADDRESS · PASSWORD · CONFIRM PASSWORD.  
Password helper: Use a strong password with a mix of letters, numbers and symbols.  
Primary CTA: CREATE ACCOUNT  
Alternative: CONTINUE WITH GOOGLE (only if OAuth is actually configured).  
Existing user: ALREADY HAVE AN ACCOUNT? SIGN IN.  
Success: YOUR ACCOUNT IS READY. Welcome to Kicks and Co.  
Errors: EMAIL ALREADY IN USE · PASSWORDS DO NOT MATCH · PASSWORD DOES NOT MEET THE REQUIREMENTS · ACCOUNT CREATION FAILED. TRY AGAIN.

Design should be a distinctive split editorial experience inspired by the supplied signup reference: atmospheric image panel, readable form panel, controlled gradients, clear focus states and a polished mobile reflow. Do not use fake testimonials or made-up social proof.

# 3.18 LOGIN (`/account/login`)

**Eyebrow:** WELCOME BACK  
**H1:** BACK IN YOUR ROTATION.  
**Body:** Sign in to revisit your saved pairs, check your orders and pick up where you left off.  
Fields: EMAIL ADDRESS · PASSWORD  
Actions: SHOW PASSWORD · FORGOT PASSWORD?  
CTA: SIGN IN  
Alternative: CONTINUE WITH GOOGLE (only if configured).  
New here? CREATE AN ACCOUNT.  
Error: WE COULDN'T SIGN YOU IN. CHECK YOUR DETAILS AND TRY AGAIN.  
Success: YOU'RE SIGNED IN. GOOD TO HAVE YOU BACK.

# 3.19 FORGOT / RESET PASSWORD (`/account/forgot-password` and reset callback)

**H1:** FORGOT YOUR PASSWORD?  
**Body:** It happens. Enter the email address linked to your account and we'll send a password-reset link if an account exists.  
Field: EMAIL ADDRESS  
CTA: SEND RESET LINK  
Success: CHECK YOUR INBOX. If an account matches that address, a reset link is on its way.  
Reset heading: SET A NEW PASSWORD.  
CTA: UPDATE PASSWORD  
Success: PASSWORD UPDATED. Sign in with your new details.

Do not reveal whether an email address is registered. Use Supabase's secure reset flow and validate callback tokens server-side.

# 3.20 ACCOUNT PROFILE (`/account` authenticated state)

Panels:
- **PERSONAL DETAILS:** full name, email (read-only or verified change flow), phone, saved address.
- **ORDER HISTORY:** reference, date, status, item count, total, view details.
- **SAVED PAIRS:** saved product list and remove action.
- **SECURITY:** password update, sign-out, session management where supported.

Copy: **YOUR DETAILS, YOUR WAY.** “Keep your contact and delivery details current so the next order is easier to review.” CTA: SAVE CHANGES. Confirmation: DETAILS UPDATED. Error: WE COULDN'T SAVE THOSE CHANGES. CHECK THE FIELDS AND TRY AGAIN.

# 3.21 ORDER HISTORY (`/account/orders`)

**H1:** YOUR ORDER HISTORY.  
**Intro:** A record of the pairs you've selected through Kicks and Co. Open an order to review its items and current status.  
Empty: NO ORDERS TO SHOW YET. Your next pair could start here. CTA: EXPLORE THE SHOP.  
Statuses must reflect real stored states only: DEMO ORDER · PENDING · CONFIRMED · PROCESSING · FULFILLED · CANCELLED. Do not show shipped/delivered unless fulfilment data supports it.

# 3.22 ORDER DETAIL (`/account/orders/[id]`)

**Heading:** ORDER {reference}  
**Subheading:** ORDER DETAILS  
Show created date, current status, demo/payment state, products, images, sizes, quantities, item prices, subtotal, shipping if configured, total, customer details and delivery address.  
CTA: CONTINUE SHOPPING.  
Privacy rule: a customer can only see their own order; admins may access all orders according to role.

# 3.23 LOOKBOOK (`/lookbook`)

**Eyebrow:** VISUAL NOTES / Kicks and Co. 001  
**H1:** FORM, IN CONTEXT.  
**Intro:** A visual study of silhouettes, proportion, texture and the spaces where sneaker culture lives. Explore the Kicks and Co. rotation through image-led edits and considered combinations.  
Captions: THE EVERYDAY FORM · COURT REFERENCES · TECHNICAL LAYERS · OUTDOOR LANGUAGE · CLASSIC PROPORTIONS.  
CTA: SHOP THE LOOKS.

Use supplied campaign and product imagery; do not fabricate people, endorsements or product styling photos that imply an actual customer shoot. Each shoppable look must link to the actual products shown.

# 3.24 JOURNAL INDEX (`/journal`)

**Eyebrow:** CULTURE NOTES  
**H1:** THE STORY GOES BEYOND THE SILHOUETTE.  
**Intro:** Essays, observations and guides from the world around sneakers. Explore the design references, communities and everyday decisions that shape a personal rotation.  
Filters: ALL STORIES · CULTURE · STYLE NOTES · DESIGN & MOVEMENT.  
Card metadata: CATEGORY · READING TIME · TITLE · EXCERPT · READ STORY.

# 3.25 JOURNAL ARTICLES (`/journal/[slug]`)

Use the three existing complete articles in the canonical copy file: “The Art of the Everyday Rotation”, “When Performance Becomes Personal Style”, and “The Silhouettes That Never Leave the Culture”. Each article must have a full-width or asymmetrical cover, readable article measure, title, dek, category, realistic reading-time estimate, section headings, pull quote, related products and related stories. Do not add fake journalist names or false publication dates. If author identity is unknown, use “Kicks and Co. EDITORIAL”.

# 3.26 ABOUT (`/about`)

**Eyebrow:** THE IDEA BEHIND THE EDIT  
**H1:** A SNEAKER IS NEVER JUST A SNEAKER.  
**Lead:** Kicks and Co. is an independent sneaker destination built around considered design, everyday movement and the culture behind the silhouettes. We believe a sneaker can change the proportion of an outfit, carry a memory, signal a community or become the pair you reach for without thinking.  
**Section — WHAT WE LOOK FOR:** We look for shape, context and a reason for a silhouette to belong. Our edit moves across court heritage, running references, skate essentials, everyday icons and outdoor-minded design.  
**Section — A ROTATION, NOT A RULEBOOK:** There is no single way to wear a sneaker and no perfect formula for building a rotation. The best pair is the one that makes sense in your world.  
**Section — OUR STANDARD:** Clear product information. Useful imagery. Honest availability. A considered selection. A straightforward experience from discovery to order.  
**Closing:** FIND YOUR NEXT FORM.  
**CTA:** EXPLORE THE SHOP.

# 3.27 CONTACT (`/contact`)

**Eyebrow:** WE'RE LISTENING  
**H1:** WHAT CAN WE HELP WITH?  
**Intro:** Questions about a pair, an order or the Kicks and Co. edit? Send a message and include the details that will help us point you in the right direction.  
Form: YOUR NAME · EMAIL ADDRESS · TOPIC (PRODUCT QUESTION / ORDER SUPPORT / SIZING / COLLABORATION / OTHER) · ORDER REFERENCE (OPTIONAL) · MESSAGE.  
CTA: SEND MESSAGE.  
Success: MESSAGE RECEIVED. Thanks for getting in touch.  
Error: YOUR MESSAGE DIDN'T GO THROUGH. PLEASE TRY AGAIN.  
Support note: Official support email, phone, business address and response hours must be configured by the store owner. Do not invent them.

# 3.28 SHIPPING (`/shipping`)

**Eyebrow:** DELIVERY INFORMATION  
**H1:** FROM OUR ROTATION TO YOUR DOOR.  
**Intro:** Delivery availability, fees and estimated timeframes depend on the destination and fulfilment setup. The store must show the applicable options and full cost before a customer submits an order.  
Sections: WHERE WE DELIVER · DELIVERY OPTIONS · FEES & ESTIMATES · ORDER UPDATES · DELIVERY ISSUES.  
Operational placeholders must be visibly marked until the owner supplies actual delivery zones, carriers, prices, cut-off times, delivery windows and lost-parcel process. Never invent “free shipping”, a delivery duration or coverage area.

# 3.29 RETURNS & EXCHANGES (`/returns`)

**Eyebrow:** AFTER THE DELIVERY  
**H1:** NOT THE RIGHT FIT? LET'S SORT IT.  
**Intro:** We want you to feel confident about the pair you choose. Review the model, size and condition when your order arrives. The live returns process will be published here once its time window, eligibility, condition requirements, fees and refund process are confirmed.  
Sections: BEFORE REQUESTING A RETURN · ELIGIBILITY · HOW TO REQUEST · EXCHANGES · REFUNDS.  
Clearly label all unapproved policy terms as “Store policy to be confirmed before launch.” Do not create legally binding deadlines or refund promises from assumptions.

# 3.30 SIZE GUIDE (`/size-guide`)

**Eyebrow:** FIND YOUR FIT  
**H1:** THE RIGHT FORM STARTS WITH THE RIGHT SIZE.  
**Intro:** Sizing can vary between brands and even between models. Use the official size chart for the exact sneaker whenever it is available. The guidance below is a starting point, not a universal conversion.  
**HOW TO MEASURE:** 1. Place a sheet of paper against a wall. 2. Stand with your heel against the wall. 3. Mark the tip of your longest toe. 4. Measure the distance in centimetres. 5. Repeat for both feet and use the longer measurement.  
**BEFORE YOU CHOOSE:** Consider width, socks and personal preference; check the brand's model-specific guidance; contact support if the listing does not provide enough information.  
Do not publish fabricated EU/US/UK conversion tables as official. If a chart is included, label its source and scope.

# 3.31 FAQ (`/faq`)

**H1:** GOOD QUESTIONS. CLEAR ANSWERS.  
**Intro:** Find quick answers about products, sizing, saved pairs, orders and the Kicks and Co. experience.

**Are the products authentic?** Kicks and Co. product sourcing and verification statements must reflect the real business process. Publish an authenticity guarantee only when the business has a documented process and can stand behind it. Until then, do not make unsupported claims.

**How do I choose my size?** Measure both feet and use the exact brand/model size guidance where available. Fit can vary by model. Contact support if you need help with a specific listing.

**Can I save a product?** Yes. Use Save Pair on a product. Saved-pair persistence depends on whether you are signed in and on the current implementation; the interface must explain if saves are browser-local or account-synchronised.

**Can I change my order?** Contact support as soon as possible with your order reference. Changes depend on the order's actual fulfilment status and the store's approved policy.

**How much is delivery?** Applicable delivery options and charges must be displayed before an order is submitted. If delivery settings are not configured in the demo, state that clearly.

**Can I return or exchange a pair?** See the Returns & Exchanges page for the approved policy. Do not promise an exchange or refund until eligibility and process are configured.

**Does checkout take payment?** No. The current Kicks and Co. checkout is a demonstration. It does not collect card details or take payment.

**How do I track an order?** Sign in and open Order History. Only show tracking information when a real fulfilment or tracking integration has supplied it.

**How can I contact Kicks and Co.?** Use the contact form. Add verified support contact details once configured.

# 3.32 PRIVACY (`/privacy`)

**H1:** YOUR INFORMATION. HANDLED WITH CARE.  
**Intro:** This page explains what information the Kicks and Co. website may collect and how it is used. The live notice must be reviewed against the actual legal business, jurisdiction, Supabase configuration, analytics, email provider, hosting, retention and international data transfers before launch.  
Sections: INFORMATION YOU PROVIDE · ACCOUNT & ORDER DATA · COOKIES & LOCAL STORAGE · WHY INFORMATION IS USED · SERVICE PROVIDERS · RETENTION · YOUR RIGHTS · CONTACT.  
This draft is not legal advice. Do not invent a company legal identity, lawful basis, regulator or retention period.

# 3.33 TERMS (`/terms`)

**H1:** THE TERMS OF THE ROTATION.  
**Intro:** These terms govern use of the Kicks and Co. website and any purchases made through the live store. The final version must be reviewed and approved for the actual legal entity and operating jurisdiction.  
Sections: ABOUT Kicks and Co. · PRODUCT INFORMATION · PRICES & AVAILABILITY · ORDERS · PAYMENT · DELIVERY · RETURNS · INTELLECTUAL PROPERTY · SITE USE · LIABILITY · GOVERNING LAW · CONTACT.  
The current demo checkout is not a live sale and does not collect payment. Do not present draft terms as approved legal advice.

---

# 4. FULL ADMIN EXPERIENCE — INTERNAL CONTENT AND WORKFLOWS

Admin is a real protected application area, not a decorative dashboard. Access path: `/admin`. A user must authenticate and have `profiles.role = 'admin'` in the dedicated Supabase project. Registration must never grant admin privileges. The first admin is promoted manually through the trusted Supabase SQL editor or a secure owner-controlled bootstrap process. Never expose service-role credentials in the browser.

## 4.1 Admin sign-in and access states

- Signed out: redirect to `/account/login?next=/admin` or a dedicated branded admin sign-in screen.
- Authenticated customer: show **YOU DON'T HAVE ACCESS TO THIS AREA.** with a safe link back to the storefront.
- Admin: enter dashboard.
- Supabase not configured: show **ADMIN DATA IS NOT CONNECTED. Configure the Kicks and Co. Supabase project before using live admin tools.** Never fake live data.

## 4.2 Dashboard (`/admin`)

**Heading:** THE Kicks and Co. CONTROL ROOM.  
**Intro:** Manage the catalogue, orders, stock and editorial content from one place.  
Metric cards: ACTIVE PRODUCTS · OPEN ORDERS · REGISTERED CUSTOMERS · LOW-STOCK VARIANTS. Every number must come from live database queries. If unavailable, show an honest empty/configuration state.

Dashboard modules: recent orders; inventory alerts; recently updated products; newsletter signups; editorial publishing status; quick actions (ADD PRODUCT, REVIEW ORDERS, UPDATE STOCK, WRITE A STORY). Use a clear, dense but readable admin layout with a distinct admin navigation rail, topbar, responsive tables and accessible status chips.

## 4.3 Products (`/admin/products`, `/admin/products/new`, `/admin/products/[id]`)

Product list columns: PRODUCT · BRAND · CATEGORY · PRICE · STATUS · STOCK · UPDATED · ACTIONS.  
Actions: CREATE PRODUCT · EDIT · DUPLICATE · ARCHIVE/UNPUBLISH.  
Product editor fields: name, slug, brand, category, description, editorial story, style notes, rotation note, price, SKU, image paths, gallery, colour variants, available sizes, inventory by size, active/published status, SEO title and description. Validate with Zod server-side and client-side. Slug must be unique. Product images must be uploaded to configured Supabase Storage or selected from known local asset records; do not accept arbitrary untrusted file paths.

## 4.4 Brands (`/admin/brands`)

Manage brand name, slug, logo/wordmark asset, cover image, editorial introduction, brand story, display order, active status and SEO metadata. Validate unique slug. Use real brand assets only.

## 4.5 Categories (`/admin/categories`)

Manage category name, slug, image, description, display order and active status. Category list begins with Lifestyle, Running, Basketball, Classics, Outdoor and Skate. Ensure products are assigned through relational metadata.

## 4.6 Collections (`/admin/collections`)

Manage collection name, slug, cover image, short description, long editorial story, selected products, sort order, publish status and SEO fields. Seed the four editorial collections: The Daily Rotation, Court Culture, Off The Grid and The Classics.

## 4.7 Orders (`/admin/orders`, `/admin/orders/[id]`)

List columns: ORDER REF · CUSTOMER · DATE · ITEMS · TOTAL · PAYMENT STATE · ORDER STATE · ACTIONS.  
Detail: customer contact, delivery address, order items, selected sizes, quantity, server-calculated totals, event timeline and internal notes.  
Status actions must follow an explicit state machine and log who changed what and when. Demo orders remain visibly marked DEMO / UNPAID. Do not mark a demo order paid or shipped. No payment provider is configured.

## 4.8 Customers (`/admin/customers`)

Show only necessary customer data: name, email, created date, order count and order history summary. Do not expose passwords, auth tokens or service secrets. Access is admin-only and actions must be audited. Do not add arbitrary customer impersonation.

## 4.9 Inventory (`/admin/inventory`)

Track variant-level stock by product and size. Columns: PRODUCT · SIZE · AVAILABLE · RESERVED (only if reservation logic exists) · STATUS · UPDATED. Support stock adjustment with reason, validation against negative stock, audit history and clear empty states. Product availability must reflect the same source of truth as storefront size selectors.

## 4.10 Journal (`/admin/journal`)

Manage title, slug, excerpt, cover image, article body, category, author label, reading time, SEO fields, draft/published state and publish date. Include preview before publishing. Seed the three approved articles from the canonical copy file. Do not invent author identities.

## 4.11 Newsletter (`/admin/newsletter`)

List subscriber email, consent timestamp and source. Export only if authorised and secure. Provide unsubscribe/suppression handling. Never expose the subscriber list publicly.

## 4.12 Content (`/admin/content`)

Manage homepage campaign copy, hero variants, category order, featured products, brand order, collection order, journal features, footer content and newsletter copy. Validate fields, preview changes and log updates. Do not let arbitrary HTML/scripts be injected into public pages.

## 4.13 Settings (`/admin/settings`)

Manage store display settings, currency (NGN), site metadata, shipping configuration only when approved, support contacts, social URLs, newsletter configuration and demo/live mode flags. Secrets belong in environment variables or a secure secret manager, never in a public setting field.

## 4.14 Admin empty, error and success copy

- Empty products: NO PRODUCTS YET. Add the first product to start building the catalogue.
- Empty orders: NO ORDERS TO REVIEW. New orders will appear here when the checkout flow is configured.
- Empty customers: NO CUSTOMER ACCOUNTS YET.
- Empty inventory: NO STOCK RECORDS. Add size-level inventory to manage availability.
- Empty journal: NO STORIES PUBLISHED. Draft the first Kicks and Co. story.
- Save success: CHANGES SAVED.
- Delete confirmation: THIS ACTION CANNOT BE UNDONE. Confirm only after displaying the exact item being deleted.
- Permission error: YOU DON'T HAVE PERMISSION TO MAKE THIS CHANGE.
- Server error: WE COULDN'T COMPLETE THAT ACTION. Nothing should be reported as saved unless the server confirms it.

---

# 5. FULL PAGE AND ROUTE INVENTORY

Public storefront:
- `/` — homepage and intro loader
- `/shop` — full catalogue
- `/new-arrivals` — latest products
- `/search` — search results
- `/categories/[slug]` — six category landing pages
- `/brands` — brand directory
- `/brands/[slug]` — ten brand pages
- `/collections` — four collection directory
- `/collections/[slug]` — four collection pages
- `/products/[slug]` — 100 product detail pages
- `/wishlist` — saved pairs
- `/cart` — shopping bag
- `/checkout` — demo checkout
- `/checkout/success/[orderId]` — order confirmation
- `/lookbook` — visual editorial lookbook
- `/journal` — journal index
- `/journal/[slug]` — three or more full articles
- `/about` — brand story
- `/contact` — contact form
- `/shipping` — shipping policy
- `/returns` — returns & exchanges
- `/size-guide` — sizing guidance
- `/faq` — FAQ
- `/privacy` — privacy notice draft
- `/terms` — terms draft

Account:
- `/account` — account dashboard/profile
- `/account/register` — create account
- `/account/login` — sign in
- `/account/forgot-password` — request password reset
- reset callback route — secure password reset completion
- `/account/orders` — order history
- `/account/orders/[id]` — order details

Admin:
- `/admin` — dashboard
- `/admin/products` — product list
- `/admin/products/new` — create product
- `/admin/products/[id]` — edit product
- `/admin/brands` — brands management
- `/admin/categories` — category management
- `/admin/collections` — collections management
- `/admin/orders` — order list
- `/admin/orders/[id]` — order detail
- `/admin/customers` — customer management
- `/admin/inventory` — inventory management
- `/admin/journal` — journal CMS
- `/admin/newsletter` — subscriber management
- `/admin/content` — homepage/content controls
- `/admin/settings` — store settings

System:
- `/not-found` — branded 404
- `/robots.txt` and `/sitemap.xml` — crawl metadata

---

# 6. PRODUCT CATALOGUE CONTENT RULES

The existing catalogue contains 100 model names across ten brands: Nike, adidas, Jordan, New Balance, ASICS, Puma, Salomon, Converse, Vans and HOKA. Use the existing canonical product copy file for each product's individual editorial introduction and styling notes. Do not replace these with generic repeated descriptions.

For every product record, maintain:
- Product name and slug.
- Brand relation.
- Category relation.
- Actual SKU if known; otherwise use a clearly labelled demo SKU.
- Verified product price or clearly labelled demo price.
- Actual images and correct model mapping.
- Available sizes and size-level inventory.
- Editorial description and style notes.
- Colourway and material only when verified.
- Publish/active state.
- SEO title and description.

**Critical asset note:** the user-provided `sneaker design(1).zip` contains UI/design reference screenshots (desktop product page, storefront layouts, mobile light/dark shopping screens and signup UI), not a folder of 100 isolated shoe cutouts. Use those images as visual references, not as product photos. Use the real product images already present in `public/assets/Products/<Brand>/` and the existing reference-assets catalogue. Audit the model-to-image mapping before any commercial use. Do not infer the exact sneaker model from an arbitrary image filename.

---

# 7. REQUIRED CUSTOMER JOURNEYS

## 7.1 Discover to product
Homepage → category/brand/collection/shop → filters/search → product detail → select size → add to bag → confirmation feedback.

## 7.2 Save a pair
Product card/detail → save pair → wishlist state updates → wishlist page shows product → remove or move to bag. Persistence must be honestly described: browser-local for guest or account-synced for authenticated users only if implemented.

## 7.3 Demo checkout
Product → choose size → cart → review → checkout form → server-side validation/repricing/availability → create demo order (if Supabase configured) → success page with demo/unpaid status → account order history. Never collect card data or mark the order paid.

## 7.4 Account
Register → email confirmation if enabled → login → profile → saved pairs/orders → sign out. Password reset must use Supabase's secure flow. Google login may be displayed only after OAuth credentials and callback URLs are configured and tested.

## 7.5 Admin
Admin user signs in → `/admin` → role verification on server → dashboard → manage catalogue/orders/stock/content. A normal customer must never access admin data by guessing a URL.

---

# 8. CONTENT, COMPLIANCE AND DATA HONESTY

Do not publish fake customer reviews, ratings, testimonials, sales figures, stock alerts, shipping promises, return deadlines, authenticity guarantees, product specifications or delivery tracking. All commercial values currently present in the demo catalogue must be reviewed. The privacy and terms pages require legal review and actual company details. Checkout is a demo and no payment gateway is required or wanted for this build.

---

# 9. ACCEPTANCE CHECKLIST

A page is not complete because it has a heading and a product grid. Every route must include:
- A meaningful page-specific hero or introduction.
- Full editorial or functional content appropriate to the page.
- Correct product/brand/collection data.
- Primary and secondary actions.
- Loading, empty, error and success states where relevant.
- Related content or a next step.
- Shared navbar/footer and design tokens.
- Responsive desktop/tablet/mobile composition.
- Accessibility: keyboard, focus, labels, contrast, alt text, reduced motion.
- Metadata and sensible SEO title/description.

The complete website should feel deliberately written and long-scroll where the content warrants it, without adding filler. Long pages need a clear narrative and section rhythm, not repeated paragraphs.
