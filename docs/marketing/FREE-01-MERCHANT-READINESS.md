# FREE-01 — UK free product listings readiness

Audit date: 2026-12-09. Source baseline: `33f78e9b723ff9f24eb408079505e61e9a0e61c9` (main). Draft / review only. No account creation, feed submission, DNS changes, paid ads, product activation, or deployment. No order placed.

## Decision
Use the real Fourthwall retail catalogue as the first potential Google Merchant Center source; do not export NOSMO's entire quote catalogue. The main domain links out to Fourthwall, so the actual purchase destination and verified/claimed Merchant Center website must be reconciled first. Free product listings are distinct from organic search for quote/category pages. Eligibility is not approval. Zero SKUs are confirmed ready for submission by this audit; this does not mean zero products are available for sale.

## Source-backed route inventory
| Source | Observed implementation | Decision |
|---|---|---|
| [Main shop](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/33f78e9b723ff9f24eb408079505e61e9a0e61c9/assets/apparel/crew/index.html#L789-L807) | Six explicit Fourthwall product slugs in partnerCheckout; also estimated prices and email order paths | Six candidates, pending destination/variant/price/stock/policy verification. |
| [Hi-vis](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/33f78e9b723ff9f24eb408079505e61e9a0e61c9/assets/apparel/crew/hi-vis.html#L62-L78) | 5 empty payment-link slots (ES478, ES477, RT23, PW310, DX413); email fallback, other sizes quoted, stock conditional | Exclude all from feed until verified fixed-price purchase flow and product compliance. |
| [Gloves](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/33f78e9b723ff9f24eb408079505e61e9a0e61c9/assets/apparel/crew/gloves.html) | 9 source article elements; guide prices and email enquiries | Exclude; article count is not SKU or available-stock count. |
| [Multibrand](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/33f78e9b723ff9f24eb408079505e61e9a0e61c9/assets/apparel/crew/multibrand.html) | 198 source article elements; guide pricing and quote links | Exclude; count is source markup, not confirmed stock. |
| [Crew packs](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/33f78e9b723ff9f24eb408079505e61e9a0e61c9/assets/apparel/crew/crew-packs.html#L124-L140) | Email order request, stock/proof/invoice confirmation | Organic enquiry route, not Shopping feed. |
| [Trousers](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/33f78e9b723ff9f24eb408079505e61e9a0e61c9/assets/apparel/crew/trousers.js#L68-L72) | printedOffers is empty | No approved printed retail variant evidenced by this file. |
| [Dynamic catalogue](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/33f78e9b723ff9f24eb408079505e61e9a0e61c9/assets/apparel/crew/catalogue-entries.js#L1-L22) | quote and Fourthwall routes accepted; remote API payload not audited | Do not auto-export; inspect actual approved products separately. |

## Candidate list (not a product feed)
Each link is taken from source mapping, not a confirmed working checkout. No invented prices, GTINs, stock, delivery dates or variants.

| Candidate slug | Actual partner URL from code | Status |
|---|---|---|
| nosmo-mandatory-09-carbon-flow-tee | [product](https://nosmo-technology-limited-shop.fourthwall.com/en-gbp/products/nosmo-mandatory-09-carbon-flow-tee) | HOLD — verify live |
| nosmo-core-tee-black | [product](https://nosmo-technology-limited-shop.fourthwall.com/en-gbp/products/nosmo-core-tee-black) | HOLD — verify live |
| worksuit-heavy-tee-black | [product](https://nosmo-technology-limited-shop.fourthwall.com/en-gbp/products/worksuit-heavy-tee-black) | HOLD — verify live |
| nosmo-long-sleeve-black | [product](https://nosmo-technology-limited-shop.fourthwall.com/en-gbp/products/nosmo-long-sleeve-black) | HOLD — verify live |
| nosmo-system-hoodie-black | [product](https://nosmo-technology-limited-shop.fourthwall.com/en-gbp/products/nosmo-system-hoodie-black) | HOLD — verify live |
| nosmo-zip-hoodie-black | [product](https://nosmo-technology-limited-shop.fourthwall.com/en-gbp/products/nosmo-zip-hoodie-black) | HOLD — verify live |

## Fastest route to free listings
Fourthwall's help article on product export (help staging domain, verify in actual dashboard) describes a native Google-format RSS feed. Candidate endpoint: https://nosmo-technology-limited-shop.fourthwall.com/.well-known/merchant-center/rss.xml . This endpoint and the first two candidate product URLs could not be retrieved by the public web reader on 9 Dec; HTTP status, stock, checkout and feed rows remain unknown. Do not interpret retrieval failure as a site outage.

1. Read-only: open Fourthwall product list and candidate feed. Confirm public, approved variant rows and exact retail seller/domain. Check existing integrations (including YouTube Product Shelf), avoid claiming a domain already managed elsewhere. Do not change DNS.
2. Inspect every candidate variant, checkout without paying, UK delivered price and currency, VAT where applicable, shipping cost/times and return/refund policy. Verify image matches the actual product. Confirm availability and accurate identifier data, never invent GTIN.
3. Record stable variant ID, title, description, link, image_link, price, availability, condition, brand, GTIN where assigned, MPN where applicable, colour, size, item_group_id and apparel attributes as applicable. No uploadable feed is produced while gates are unresolved. Native Fourthwall source preferred to duplicate manually maintained feed.
4. Check site claim/domain matching, payment method and clear customer contact, delivery and returns policies. If the checkout platform/merchant arrangement cannot satisfy Google, stop; do not force catalogue links on the corporate domain into Merchant Center.
5. Once reviewed and explicitly approved, configure UK/GBP delivery and returns in Merchant Center, select free listings only, validate diagnostics, check approval status. Do not enable paid campaigns. Never assume listing approval or impressions.

## Competitor benchmark (public pages checked 9 Dec)
- [MyWorkwear](https://www.myworkwear.co.uk/quick-quote): provides both a basket and a separate tailored quote path. Keep NOSMO enquiry and retail paths separate.
- [Workwear Direct](https://www.workwear-direct.com/page/instant-quote): customer chooses garment, logo, quantity, then gets a price estimate checked by the seller. For NOSMO, a clear guide-price/quote flow is a better immediate B2B conversion path than misrepresenting quotes as checkout.
- [Workwear Ltd](https://www.workwear.ltd/): presents team bundles and a per-person approach. Test per-person breakdown only for genuinely confirmed totals; no invented savings.
No competitor volume, ranking or revenue estimates.

## Search Console
Recent notices reviewed privately: redirect exclusion remains known; authenticated Pages / Performance / URL Inspection reports not available to this run. No fresh metrics; indexed URLs, impressions, clicks and CTR unknown. No private message content or IDs retained here.

## Static verification
Read immutable main snapshot, extracted partnerCheckout mapping (6 unique slugs), counted five empty PAY keys, counted 9 and 198 article elements, checked source paths and quote logic. No live checkout, feed XML parse, Merchant Center authentication or browser test performed. No product file changed.

## References
- Google free listings: https://support.google.com/merchants/answer/13889434?hl=en-GB
- Online store requirements: https://support.google.com/merchants/answer/12160471?hl=en
- Checkout: https://support.google.com/merchants/answer/9158778?hl=en-GB
- Product specification: https://support.google.com/merchants/answer/7052112?hl=en-GB
- Fourthwall feed documentation (staging help, independently verify): https://help.staging.fourthwall.com/frequently-asked-questions/products-and-shop-features/export-product-lists
- Fourthwall custom domain guidance: https://help.fourthwall.com/getting-started/setting-up-your-shop/get-started/set-up-your-custom-domain

Handoff: FREE-01 / GPT / REVIEW (activation blocked pending authenticated dashboard and variant checks). Next independent task: SEO-05, audit current source for discoverable links, metadata and speed; rebuild SEO-01 patch against main without touching PR #52. Budget GBP 0.
