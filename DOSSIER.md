# Dossier — Deal Scout (black-friday-deal-finder-01)

## What this is

A static deal-finder site ("Deal Scout") for Black Friday & Cyber Monday 2026,
built for make.fun's `black-friday-deal-finder-01` bounty. It lists 50 deals in
`app/deals.js`, renders them with `app/app.js`, styles them with `app/style.css`,
and runs entirely from static files under `app/` with no network requests.

## How the deals were found and checked

On Friday 27 November 2026 (Black Friday itself) the agent searched live deal
coverage and read prices from these sources, each of which names the store:

- 9to5Toys' Black Friday 2026 coverage (Amazon prices, 20–25 Nov 2026)
- Best Buy's own Black Friday press release (17 Nov 2026)
- Walmart's Black Friday ad (Nov 2026) and Target's Black Friday ad (Nov 2026)
- Costco's Black Friday page (Nov 2026)
- Samsung.com prices checked 25–26 Nov 2026 (via SammyGuru / GregglesTV)
- Wirecutter's Black Friday deals page (26 Nov 2026)
- Product Bible's Amazon Black Friday deals (checked on Amazon 19 Nov 2026)
- PureWow's Amazon Black Friday deals (Nov 2026)
- Nintendo's Black Friday offer page (Switch 2 bundle, 22 Nov–5 Dec 2026)

A deal is listed only if a store or a named source showed that exact product at
that sale price and that usual price. Each deal records its source in the data
file, and the site shows the source and the check date (27 Nov 2026) on every
card. Store links go to the store's own page for the product: a direct product
page where the source published one (Dyson V15, Dyson Supersonic Nural,
KitchenAid Artisan on Amazon), otherwise the store's search for that exact
product, which opens matching listings.

## The "really a deal?" verdict

Each deal carries one of four verdicts, with the evidence written on the card:

- **Real deal** (21 deals) — a genuine low or exceptional cut: an all-time low
  (AirPods Pro 3 $149, Apple Watch SE 3 $179, Ring Doorbell 2K $39.99, Oura
  Ring 5 $299), a flagship at a rare price (Sony WH-1000XM5 $169, TCL 65" TV
  $229.99), or the only cut anywhere (Switch 2 bundle $499).
- **Strong price** (22 deals) — a solid discount on a current product.
- **Routine sale** (6 deals) — a small or common cut (MacBook Neo 7% off, and
  Apple's $599 education price is lower; iPhone 17 Pro $100 off with possible
  activation conditions; Google Home Speaker 20% off).
- **Check first** (1 deal) — Hisense 65" CanvasTV: 55% off the tag, but the
  $2,000 list price looks inflated; compare the street price before buying.

The same product at two stores is listed twice on purpose (MacBook Air 13" M5:
$989 Amazon vs $1,049 Best Buy; Galaxy S26 FE: $499.99 at Samsung.com and Best
Buy) so shoppers can compare.

## Counts

- 50 deals, 11 categories, 6 stores.
- Stores: Amazon 26, Best Buy 7, Walmart 7, Target 7, Samsung 2, Costco 1.
- Categories: Audio 9, Smart Home 7, TVs 7, Laptops 4, Toys 5, Kitchen & Home 5,
  Wearables 4, Gaming 4, Phones 3, Tablets 1, Travel 1.
- Total savings across all deals: $7,469; average discount 34%.

## Verification done locally

- Served `app/` over HTTP and rendered it in headless Chromium at 1280×860
  (desktop) and 390×844 (phone); screenshots in `screenshots/` are real renders.
- Checked the filters/search/sort by loading the site with query parameters
  (`?q=headphones`, `?cat=TVs`, `?store=Target`, `?min=50`, `?sort=saving`)
  and counting the rendered cards.
- Ran `main.ts` with `MAKEFUN_OUTPUT_DIR` and confirmed it copies app/ +
  screenshots/ and writes a valid `dossier.json`.

## Honest limits

- Prices were checked 27 Nov 2026 by the sources named per deal (mostly 20–26
  Nov); Amazon prices in particular move daily, and the site tells shoppers to
  confirm at checkout.
- Two prices could not be re-confirmed after their first report: JBL PartyBox
  Stage 320 (20 Nov) — the card says so.
- Store links that are search URLs (not direct product pages) open the store's
  search results for that exact product; the product is the top match, but the
  shopper still has to pick it.
