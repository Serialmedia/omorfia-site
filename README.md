# Omorfia Salon & Day Spa — omorfiapk.com

Static multi-page site, built for local SEO. Fifteen pages, each targeting a money search
("hair salon poughkeepsie", "massage poughkeepsie", etc.), with DaySpa LocalBusiness +
Service + FAQPage + Breadcrumb schema on every page, sitemap.xml, robots.txt, clean URLs.

## Before deploying — one required edit
Every "Book" button currently points to the placeholder `REPLACE_BOOKING_URL`.
Find-and-replace it across all .html files with the Boulevard self-booking link
(GitHub web editor: press `.` in the repo to open VS Code web, then global find/replace).

## Deploy (same pipeline as the KBG hub)
1. New GitHub repo (e.g. `omorfia-site`) → upload everything in this folder.
2. Vercel → Add New Project → import the repo → Deploy (static, no build settings).
3. Vercel → Domains → add `omorfiapk.com` → update the A/CNAME records at GoDaddy
   (this moves the domain off Base44 — the old site is replaced the moment DNS flips).
4. Google Search Console → add/verify omorfiapk.com → submit `sitemap.xml`.

## Local SEO checklist (this is where rankings are actually won)
- [ ] Confirm hours match the Google Business Profile letter-for-letter
      (site says Open Daily 9 AM–8 PM, schema declares all 7 days 9–8; if Sunday hours differ, fix in build.py).
- [ ] Set omorfiapk.com as the website on the Google Business Profile.
- [ ] 301-redirect omorfianewyork.com AND omorfiadayspa.com → omorfiapk.com (the old duplicate site is
      splitting your local signals — this is the single biggest cleanup available).
- [ ] Same name/address/phone everywhere: GBP, Yelp, Facebook, Instagram bio, Chamber listing.
- [ ] Footer link from kyriacoubeauty.com and the other KBG sites to omorfiapk.com.
- [ ] Reviews: ask every happy guest for a Google review; reply to all of them.

## Editing
`build.py` (one level up in the working copy) regenerates every page from one data file —
copy, prices, FAQ answers, hours, phone all live there. Edit → `python3 build.py` → commit.

## v2 — photo-forward upgrade (Marion-style structure)
- New pages: /wedding/ (bridal — high-value local SEO), /specials/ (new-guest offer funnel),
  /gift-cards/, /reviews/. Nav now has Salon / Spa / About dropdowns + utility bar.
- PHOTOS: currently stock placeholders hotlinked from Unsplash (fine for launch, but replace
  with real Omorfia photos ASAP — real photos convert better and help local SEO). To swap:
  put files in /images/ and change the IMG urls at the top of build.py, then rebuild.
- GIFT CARDS: buttons use the REPLACE_GIFTCARD_URL placeholder — Boulevard sells gift cards
  online; paste that link (or set it to the booking link).
- REVIEWS: the quotes on / and /reviews/ are shortened samples — replace with real Google
  reviews (copy 3–6 favorites into REVIEWS in build.py).

- Kyriacou dropdown and Kyriacou Beauty Group mentions removed Nov 29, 2026 (owner: Stavros Kyriacou, Omorfia Spas).

## Shop (/shop/, added Dec 23, 2026)
- Products live in the `SHOP` list in build.py. Buy opens the Boulevard pop-up on that product; clients pay there and the spa ships the order (everything bought online is shipped, no pickup). Boulevard's product checkout never asks for an address, so the first Buy of a visit opens a short form for it, and Boulevard opens once the address is saved (see Forms); match it to the paid Boulevard order by name or email.
- A product sells online only while Online sales is ON for it in Boulevard (Manage > Products > the product).
- Boulevard does not stop a sale when its stock count is zero. When something sells out: turn Online sales off in Boulevard
  and add `hold=True` to its line in `SHOP` (the card then says "Call to order"), rebuild, push.
- Prices in `SHOP` are Boulevard's price for this location. If a price changes there, change it here too.
- The page shows one price per product: Boulevard's price plus the 3% credit card fee. New York does not allow charging a card customer more than the posted price (Gen. Bus. Law 518).
- Layout: "All" shows one swipe row per brand. Picking a brand or a need shows the matches as a grid.
- Repechage is left out on purpose (his ask, Dec 23, 2026).
- Kyriacou Cosmetics sets (the `kc=` lines) are sold and shipped by the Kyriacou Shopify store. The page reads price and availability from kyriacoubeauty.com on every visit, so sold-out sets turn back to Buy by themselves.
- Returns text: New York requires online stores to show a refund policy before checkout (Gen. Bus. Law 218-a). Edit it in the shop page body.

## Forms (moved off FormSubmit Dec 25, 2026)
- The shop's shipping form, the membership form ("Ask Stavros" on /memberships/) and the quiz post to `api/form.js`, a small
  Vercel function. It files each one in its own Google Form in Stavros's account ("Omorfia shipping addresses",
  "Omorfia membership sign-ups", "Omorfia quiz leads"). Those forms email him and fill the "Omorfia website forms" spreadsheet.
- Keep the three Google Forms published. If one is deleted, closed, or its questions are replaced, update the ids in `api/form.js`.
- To add a field: add the question to the Google Form, then its entry id to `api/form.js`.
