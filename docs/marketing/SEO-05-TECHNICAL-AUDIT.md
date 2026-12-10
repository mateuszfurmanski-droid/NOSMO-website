# SEO-05 — technical shop audit, 2026-12-10

Scope: public UK storefront only. Immutable source baseline `ed6dd36b08e960cd524ccb40f9d81a24acead15e`. No live changes, no price/offer changes, no spend. The 9 Dec main commit 22a9b717920a092c08580ec12afb7c29734aed7f already added canonical/share metadata and shop sitemap entries; the previous SEO-01 patch must not be merged over this newer work.

## Verified today
- Live read-only extraction of all five public URLs succeeded with matching self-canonical on https://nosmotechnology.co.uk. The live sitemap lists 21 URLs including all five shop pages. This is reachability and declared metadata, not proof of indexing or HTTP header-chain verification.
- Static checks: 21 sitemap URLs; unique, same host, no entries matching the current 12 Disallow prefixes. All five shop pages have a unique title and description, viewport, matching canonical and og:url and sitemap inclusion; no head noindex and no missing static img alt attribute. Robots unchanged; robots is not authentication.
- Reproducible dependency-free audit: `node scripts/marketing/shop-seo-audit.cjs`. The same pure audit function was executed against all eight immutable fetched source files in the tool runtime; zero hard-check failures. Negative tests: deliberately remove canonical and inject a blocked preview sitemap entry; both detected. Node CLI wrapper not separately executed. This is a deliberately narrow static tag scan, not a standards HTML parser, rendered crawl, HTTP test or Lighthouse test.

| Page | HTML characters | H1 | img | lazy | width+height | anchors with href | articles | JSON-LD Product/Offer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| index.html | 158643 | 1 | 29 | 10 | 14 | 36 | 10 | 0/0 |
| crew-packs.html | 16149 | 1 | 4 | 0 | 3 | 5 | 0 | 0/0 |
| hi-vis.html | 12759 | 1 | 6 | 5 | 5 | 10 | 5 | 5/5 |
| gloves.html | 21864 | 3 | 9 | 1 | 8 | 46 | 8 | 0/0 |
| multibrand.html | 435876 | 1 | 165 | 152 | 147 | 775 | 198 | 0/0 |

These are source counts, not actual transferred bytes, visibility, inventory, performance or indexed pages. Empty alt may be correct for decorative/duplicate UI images. Missing dimensions may be handled by CSS.

## Actionable findings (review before changes)
1. P1: hi-vis has five Product/Offer entities in a category-level JSON-LD graph, fragment URLs and email-order CTAs (not verified direct checkout). Google product-rich-result guidance focuses on distinct single-product pages; merchant listings require purchase on page. No claim of a policy penalty or invalid JSON. Do not add availability, reviews or merchant feed until verified. Propose category CollectionPage/ItemList without Offer, or keep category plain and build dedicated public model pages only for commercially verified products; review with commercial owner before editing.
2. P1: multibrand initial source is 435876 characters with 198 article elements. The JS limits display to 24 and Show more reveals already-present cards; this reduces visual clutter but not initial HTML. Product photo anchors and quote mailto are not independent internal product pages. After confirmed sales eligibility, use durable model URLs and crawlable category links; do not create 198 thin pages or index every filter. Check rendered visibility with JS disabled/enabled.
3. P1: gloves page has 3 H1s, with separate gloves and hi-vis sections; not a Google penalty by itself. Review one clear main topic, use H2 for other sections, preserve visual CSS and navigation. Only one of nine static image tags is explicitly lazy; do not assume all others are fetched immediately. Review above-fold images and defer the lower cards after browser profiling. Never lazy-load the actual LCP image.
4. P2: shop hero uses fetchpriority=high but lacks intrinsic width and height; verify rendered LCP and CSS aspect ratio, use actual asset dimensions if required. Check local/third-party image failures and rights. Avoid altering supplier imagery or certification claims.
5. P1: performance measurement still blocked; attempt to access public PageSpeed API for mobile shop failed. No LCP, INP, CLS, Lighthouse score, compression or request timing measured. Use https://pagespeed.web.dev/ and mobile Chrome at 360/390 CSS px; run 3 lab tests per page and record median LCP/CLS, network payload and JS; field INP and p75 CWV from CrUX/Search Console only when available. Targets LCP <=2.5 s, INP <=200 ms, CLS <=0.1. Record before/after and verify quote flow without actually submitting.

## Competitor benchmark (read-only, 10 Dec)
- MyWorkwear: separate product landing page for Portwest S478, colour/size selection, quantity pricing and logo option: https://www.myworkwear.co.uk/portwest-hi-vis-t-shirt-s-s-2 . S478 is not assumed identical to ES478. 
- Workwear.co.uk: dedicated A120 black glove URL, size/quantity selector and per-pair/pack explanation: https://www.workwear.co.uk/portwest-a120-pu-palm-coated-all-round-black-gloves.html . Compare pack quantity, VAT, branding and delivered total before comparing prices; no current price/stock claim made.
- NOSMO should prioritise dedicated, useful pages for the first confirmed products, with size, pack quantity, delivery, returns and truthful purchase/quote CTA. No competitor content copied.

## Search Console
Available mail search since 6 Dec returned the known Page with redirect notice only; no new performance export or URL inspection result. Authenticated property data not available; actual index count, impressions, clicks, sales and Google-selected canonical unknown. No private email content stored. After approval, verify URL Inspection, Page indexing, sitemaps and CWV for both domains; do not request validation until redirects are verified.

## Sources
- https://developers.google.com/search/docs/appearance/structured-data/merchant-listing
- https://developers.google.com/search/docs/appearance/structured-data/product-snippet
- https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading
- https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- https://developers.google.com/search/docs/appearance/core-web-vitals

Next: review existing live metadata instead of merging outdated SEO-01; FREE-02 read-only Bing/Google setup, then browser performance baseline and first verified model landing page after sales approval. PR #52 and main untouched by this work.
