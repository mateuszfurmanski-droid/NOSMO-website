# NOSMO Growth & Marketing — working queue

Updated: 2026-12-12. Budget: GBP 0 unless separately authorised. This is a shared working branch, not a release. Public repository: no credentials, customer data, private correspondence or confidential material.

## Operating rules
- Prioritise UK construction crews and a first legitimate apparel sale; then expand NOSMO software discovery.
- Read this queue and latest commits before picking one task. Claim the task with owner, UTC timestamp, scope and separate feature branch; avoid overlapping files. Record evidence, test status, blocker and next action. If blocked, mark BLOCKED and pick the next READY task.
- Preserve main, PR #52 and its prices; no merge, deployment, DNS change, paid advertising or unverified product activation without approval. Keep private previews out of sitemap; robots.txt is not access control.
- Publish only verified availability, price, delivery, branding rights and applicable safety certification. Never advertise a quote-only or draft SKU as purchasable. No spam, fake reviews, bought backlinks or scraped contact lists.
- Role proposals: GPT = technical SEO and web changes; Claude = commercial research, fulfilment and competition; Muse = approved creative assets; Dot = coordination and verification. External agents must read/accept tasks themselves; no claim they have been notified.
- Daily review: select one highest priority unblocked task, make a tangible draft or isolated patch, verify, record handoff. Weekly: compare impressions, clicks, CTR, indexed public URLs, qualified enquiries and confirmed sales. Unknown values remain unknown, not zero.

## Queue
| ID | Priority | Owner proposal | Status | Deliverable / acceptance |
|---|---|---|---|---|
| SEO-01 | P0 | GPT | REVIEW | Superseded by newer main metadata changes: 5 public shop canonicals and 21 sitemap URLs verified live 10 Dec. Do not merge stale 17-URL patch; Google indexing still unknown. |
| SEO-02 | P0 | GPT | BLOCKED | Reproducible 24-URL diagnostic and target mapping prepared; exact HTTP headers require network-enabled terminal. |
| SEO-03 | P0 | Dot/GPT | BLOCKED | Obtain Search Console URL inspection/Pages data for both properties and shop; verify indexing, canonical selected by Google and sitemap submission after approved release. |
| SALES-01 | P0 | Claude | OCCUPIED | Verify sellable UK SKUs, landed costs, returns, direct dispatch and branding/certification evidence; separate confirmed and draft. |
| SEO-04 | P1 | GPT | REVIEW | Four existing page-intent mappings, distinct English copy/FAQ, competitor research; search volume and ranking unverified. |
| SEO-05 | P1 | GPT | REVIEW | Five live canonicals and 21-URL sitemap verified; static audit and regression script saved, no hard failures. Category Product/Offer and mobile performance risks identified; actual CWV blocked. |
| FREE-01 | P1 | GPT | REVIEW | UK Merchant Center readiness audit complete; six Fourthwall candidates on HOLD, quote-only inventory excluded; activation blocked pending live variant and account verification. No feed submitted. |
| FREE-02 | P1 | GPT | REVIEW | Google/Bing onboarding runbook and 10-row inspection worksheet ready; live preflight passed for 5 shop URLs and 21 sitemap entries; account ownership and submission BLOCKED pending access/approval. |
| SOCIAL-01 | P1 | GPT | REVIEW | Three English quote-only posts, two editable original text-only SVG creatives and three UTM links ready; posting BLOCKED pending live enquiry path, commercial verification, brand approval and group rules. |
| SOCIAL-02 | P2 | Claude | READY | Identify relevant free UK trade directories, partners and associations; verify listing terms and eligibility. Draft useful outreach, no mass messaging. |
| GBP-01 | P2 | Dot | READY | Check Business Profile eligibility for real in-person customer contact; online-only shop does not qualify on its own. No fictitious locations. |
| KPI-01 | P1 | GPT | REVIEW | Private-use 17-column weekly KPI template and runbook ready; static baseline 5/5 public shop pages, 21 unique sitemap entries, 12 robots exclusions. Actual metrics BLOCKED pending authorised exports. |

## First content drafts (English, review only)
- LinkedIn: "Outfit your crew with NOSMO Work Apparel. Explore work trousers, printed workwear and selected safety footwear, or request a crew-pack quote for your team. UK enquiries welcome." Link: https://nosmotechnology.co.uk/assets/apparel/crew/
- Crew packs: "Planning workwear for a team of five or ten? Tell us your sizes and branding requirements. Request a tailored quote; final availability and prices are confirmed before ordering." Link: https://nosmotechnology.co.uk/assets/apparel/crew/crew-packs.html
- Search snippet proposal: "Explore NOSMO Work Apparel for UK trades: workwear, work trousers and selected safety footwear. Request a personalised crew-pack quote." Review only; no claim of certification or stock.

## Measurement
Record week ending | indexed public pages | clicks | impressions | CTR | qualified enquiries | confirmed sales | changes | blockers. Baseline not yet available. Use utm_source, utm_medium and utm_campaign for approved links; no personal data in URL.

## References
- https://developers.google.com/search/docs/crawling-indexing/301-redirects
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://support.google.com/merchants/answer/13889434?hl=en-GB
- https://support.google.com/business/answer/13763036?hl=en-GB

## Handoff format
Task ID / owner / status / branch & commit / files / verification evidence / blocker / next action. Keep commercial-sensitive details outside this public repo.

- SEO-02 / GPT / claimed 2026-12-08 08:45 UTC / branch `marketing/seo-02-20261208` / read-only redirect audit and reproducible probe.

- SEO-02 / GPT / BLOCKED / [audit and probe](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/marketing/seo-02-20261208/docs/marketing/SEO-02-REDIRECT-AUDIT.md) / commit `503098a580f8a737d802f5704b521f323f000bf8` / public homepage and shop read; full HTTP header test unavailable (network restriction); next run probe from network-enabled terminal.
- SEO-01 / REVIEW / main advanced after initial SEO patch; rebuild metadata-only patch against latest main before approval. Do not overwrite storefront changes.
- SALES-01 / OCCUPIED / parallel commercial catalogue work and existing manual fulfilment pilot branch; avoid duplicate changes. Evidence remains in authorised private channels, not in public repo. No claim of completed verification.
- SEO-03 / BLOCKED / no authenticated Search Console report or performance export available; index count and clicks unknown.
- SEO-04 / GPT / claimed 2026-12-08 08:45 UTC / branch `marketing/seo-04-20261208` / public competitor and search-intent analysis, draft only.

- SEO-04 / GPT / REVIEW / [UK search intent and copy](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/marketing/seo-04-20261208/docs/marketing/SEO-04-UK-SEARCH-INTENT.md) / commit `232822355d9d7aff6544030664a4baa144e3ec92` / checked four current source heads and public competitors; draft only. Next: review metadata patch against latest main, verify four public URLs and canonical/robots; no product changes.

- FREE-01 / GPT / claimed 2026-12-09 08:35 UTC / `marketing/free-01-20261209` / read-only Merchant Center eligibility and catalogue purchase-flow audit; documentation only, no commercial SKU changes.

- FREE-01 / GPT / REVIEW / [merchant readiness and candidate list](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/marketing/free-01-20261209/docs/marketing/FREE-01-MERCHANT-READINESS.md) / commit `c7cb791b498f9193b3226510addf482a0db3e4fd` / immutable main snapshot `33f78e9b723ff9f24eb408079505e61e9a0e61c9`; verified 6 unique Fourthwall route slugs, 5 empty hi-vis payment slots, 9 glove and 198 multibrand article elements (not stock counts). Native feed documented but unavailable to web reader; no confirmed submission-ready variants. Competitor quote/checkout benchmark and policy links recorded. Search Console authenticated data still unavailable. Next: SEO-05; refresh SEO-01 against latest main before approval. PR #52 unchanged, no deployment or spend.

- SEO-05 / GPT / claimed 2026-12-10 08:55 UTC / `marketing/seo-05-20261210` / current main snapshot `ed6dd36b08e960cd524ccb40f9d81a24acead15e` / read-only technical SEO audit and isolated regression checks; no changes to live storefront or products.

- SEO-05 / GPT / REVIEW / [technical audit](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/marketing/seo-05-20261210/docs/marketing/SEO-05-TECHNICAL-AUDIT.md) and [static regression script](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/marketing/seo-05-20261210/scripts/marketing/shop-seo-audit.cjs) / commit `6479b3ef025c8784432d86e8b9f9b9e40660c136` / 5 live public URLs and 21 sitemap entries; 0 static hard-check failures; 2 negative tests caught intentional faults; 5 category-level Product/Offer entities on email-order hi-vis page; 198 source cards on multibrand, 24 visible initially by JS. No CWV measurement (PageSpeed unavailable), no authenticated Search Console metrics. SEO-01 older patch superseded by current main, no merge. Next FREE-02, then browser profiling and verified single-product landing pages. PR #52 head unchanged `fbfbbbabeae1e131e5b76b5d58c5bd4735fb7f11`; no production change, no spend.

- FREE-02 / GPT / claimed 2026-12-11 08:37 UTC / `marketing/free-02-20261211` / read-only Bing and Google verification runbook, no account or site changes.

- FREE-02 / GPT / REVIEW / [webmaster runbook](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/marketing/free-02-20261211/docs/marketing/FREE-02-WEBMASTER-RUNBOOK.md) and [inspection template](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/marketing/free-02-20261211/docs/marketing/FREE-02-INSPECTION-TEMPLATE.md) / commit `daf8cd54c749841e0dc0e2a405349932dee1dce5` / snapshot `5a49129d4787276113adbd0ebd027098fdd0471c` / 21 unique HTTPS sitemap entries, 5 public shop self-canonicals and 12 preserved robots disallows, 10 engine/URL worksheet rows; both files verified by readback. Three UK competitor pages and official Google/Bing guidance reviewed. No newer relevant indexing alert found; account metrics and ownership unverified; short domain live fetch unavailable today (not proof of outage). No sitemap submission, no account connection, no spend. Next: KPI-01 or next unoccupied READY task; obtain private dashboard exports or delegated read access separately. No production changes, PR #52 untouched.

- KPI-01 / GPT / claimed 2026-12-11 10:00 UTC / `marketing/kpi-01-20261211` / private-use aggregate measurement template, validation and public-site baseline; no analytics installation or commercial data publication.

- KPI-01 / GPT / REVIEW / [measurement runbook](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/marketing/kpi-01-20261211/docs/marketing/KPI-01-MEASUREMENT-RUNBOOK.md) and [blank weekly CSV](https://github.com/mateuszfurmanski-droid/NOSMO-website/blob/marketing/kpi-01-20261211/docs/marketing/KPI-01-WEEKLY-TEMPLATE.csv) / commit `14c36c5000450166e884b960f25a6f4184dcc2e2` / main snapshot `2097cc4ddd1520a81efebc5c52820f4bada14da2`; static 5/5 canonical/sitemap/robots checks, 21 unique sitemap entries, 12 exclusions; CSV 17 fields with 13 metric blanks, 4 CTR cases and 4 UTM path/source checks passed, both files readback exact. Two public UK competitor purchase/quote journeys reviewed. No newer relevant indexing alert found; authenticated Google/Bing and sales exports unavailable, actual KPIs unknown. No live HTTP or purchase test, no tracking installed, no customer data stored. PR #52 head unchanged at audit. Next: SOCIAL-01 if still READY; obtain private exports after complete week. No spend or production changes.

- SOCIAL-01 / GPT / claimed 2026-12-12 08:15 UTC / `marketing/social-01-20261212` / draft English organic campaign and original editable text-only artwork; no posting, product or commercial data changes. Muse was the proposed owner, not an active claimant.

- SOCIAL-01 / GPT / REVIEW / [campaign drafts and artwork](https://github.com/mateuszfurmanski-droid/NOSMO-website/tree/marketing/social-01-20261212/docs/marketing/social-01) / commit `56bdb19e6e379fc1b8b75807a6c58cb7865ae8a0` / source snapshot `b94fc6b6d1a5be7f8df57819a7e8a5cc5f9018ad`; three English platform-specific posts, 1080x1080 and 1080x1920 editable SVGs, 3 UTM links. Five static assertions and exact readback of all 3 files passed; no rendered mobile or transaction tests. MyWorkwear and WorkRig public competitor pages and ASA guidance checked. Both destination canonicals and sitemap inclusion checked in source; public web fetch unavailable, not evidence of outage. Current crew-pack metadata price/delivery claims require commercial verification before promotion; no changes made to those claims. No approved product photo rights established, so original text-only drafts used; no posts, spend or account changes. No newer relevant Search Console email alert found; authenticated metrics unknown. PR #52 head unchanged at end of task. Next: SOCIAL-02 if still READY; approve creative and confirm working quote flow and fulfilment before publication. SALES-01 remains OCCUPIED; no claim of other agents' work.
