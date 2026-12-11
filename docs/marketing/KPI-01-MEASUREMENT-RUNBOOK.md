# KPI-01 — private measurement runbook (review only)
Date: 2026-12-11. Source snapshot: `2097cc4ddd1520a81efebc5c52820f4bada14da2`. Budget GBP 0. Copy the blank CSV into a private workspace; never commit populated sales, customer, account exports or other confidential data to this public repository.

## Technical baseline (source, not indexing)
- 21 sitemap entries, 21 unique; 12 existing robots exclusions.
- 5/5 shop pages pass static canonical, sitemap membership and robots-prefix checks.
- These are source observations, not live HTTP tests or evidence of Google/Bing indexing.
- Actual clicks, impressions, indexed URLs, enquiries, paid orders and revenue unknown; no authenticated report obtained. Scoped inbox check found no newer relevant Search Console alert. No private correspondence stored.
| Public page | Canonical | Sitemap | Robots prefix |
|---|---|---|---|
| https://nosmotechnology.co.uk/assets/apparel/crew/ | self | yes | allowed |
| https://nosmotechnology.co.uk/assets/apparel/crew/multibrand.html | self | yes | allowed |
| https://nosmotechnology.co.uk/assets/apparel/crew/hi-vis.html | self | yes | allowed |
| https://nosmotechnology.co.uk/assets/apparel/crew/gloves.html | self | yes | allowed |
| https://nosmotechnology.co.uk/assets/apparel/crew/crew-packs.html | self | yes | allowed |

## Weekly collection
Use Monday–Sunday UK reporting weeks, complete periods only. First period 7–13 Dec; collect when data is final. Record dashboard timezone if different. Use Web search, UK and canonical shop prefix; do not sum overlapping properties or visible query rows; do not mix page totals with property totals.
1. Google Search Console Performance: clicks and impressions, export privately. URL Inspection: check all five canonical URLs individually; indexed count only after all five checks.
2. Bing Webmaster Tools: same scope if available; otherwise note differences and avoid misleading comparisons.
3. Count distinct genuine qualified enquiries, quotes sent and paid orders from authorised records; exclude tests, spam, duplicates and failed orders. Enquiries by received date, orders by payment date. Do not infer same-week lead conversion from these totals.
4. Net sales excluding VAT before refunds; record refunds excluding VAT separately, GBP. Reconcile to actual orders; revenue is not profit.
5. CTR percentage = 100 * clicks / impressions when both known and impressions > 0; otherwise blank. Verified zero is 0, unavailable is blank. No invented goals.
6. Weekly review: rising impressions but falling CTR -> review copy; low enquiries -> review CTA; low paid orders relative to quotes -> investigate price, availability and delivery. Treat these as diagnostic prompts, not causal proof. Record evidence and one next action privately.

## Attribution without new tracking
Draft links only; lowercase snake_case, stable campaign names, no personal identifiers. UTM labels do not themselves measure clicks or prove attribution. Use voluntary source question or existing authorised aggregate reporting; keep unknown separate. No pixels, cookies, analytics tags, individual profiling or account changes. Review UK privacy requirements before any installation.
- linkedin: https://nosmotechnology.co.uk/assets/apparel/crew/crew-packs.html?utm_source=linkedin&utm_medium=organic_social&utm_campaign=crew_packs_uk&utm_content=post_01
- instagram: https://nosmotechnology.co.uk/assets/apparel/crew/crew-packs.html?utm_source=instagram&utm_medium=organic_social&utm_campaign=crew_packs_uk&utm_content=post_01
- facebook: https://nosmotechnology.co.uk/assets/apparel/crew/?utm_source=facebook&utm_medium=organic_social&utm_campaign=workwear_uk&utm_content=trade_group_01
- partner_directory: https://nosmotechnology.co.uk/assets/apparel/crew/?utm_source=partner_directory&utm_medium=referral&utm_campaign=workwear_uk&utm_content=listing_01

## Public competition
- https://www.myworkwear.co.uk/quick-quote — tailored quote workflow; track qualified enquiries separately from orders.
- https://www.workwearexpress.com/workwear — category-led branded workwear browsing; separate quote and checkout funnels. No competitor conversion rates or NOSMO rankings inferred.

## References
- https://support.google.com/webmasters/answer/7576553?hl=en-GB
- https://support.google.com/webmasters/answer/7042828?hl=en
- https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/

## Validation
CSV 17 columns, 13 numeric fields blank; 4 CTR test cases including zero and missing inputs; 4 campaign URLs match canonical sitemap paths and source query. No browser or transaction test. No production changes, trackers, paid promotion or product activation. Next: obtain authorised private exports and finish the first weekly period; meanwhile draft SOCIAL-01 if unclaimed.
