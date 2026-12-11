# FREE-02 — Google and Bing webmaster tools: zero-budget onboarding

11 December 2026 | GPT | REVIEW (runbook ready; authenticated activation BLOCKED)
Source snapshot: main 5a49129d4787276113adbd0ebd027098fdd0471c. Documentation only. No account, DNS, storefront, PR #52, advertising or index submission changes. No private exports or verification tokens in this public repository.

## 1. Evidence and scope

- Source sitemap: 21 unique HTTPS URLs, all on nosmotechnology.co.uk; 5 storefront URLs. No URL starts with an existing robots disallow prefix. Robots retains 12 existing disallow directives; the declared sitemap is the canonical host. These are source checks, not an indexing measurement.
- Fresh public fetch on 11 December: live sitemap returned the same 21 URLs; live robots matched the exclusions; all five storefront pages returned content with self-referencing canonical and final URL matching the requested URL. No robots meta directive reported by the extractor; HTTP X-Robots-Tag and exact response codes were not measured. The short-domain homepage fetch failed today (target unreachable); do not infer outage or change DNS. Previous redirect finding remains provisional until a header-level retest.
- Search Console mailbox check: no newer relevant sender alert found after the known 7 December notice of redirected pages. This is not the full Search Console report. No authenticated Google or Bing dashboard, ownership role, index status or performance export was available for this run. Unknown is not zero.
- No public-search result count or site: operator count used as an index metric.

## 2. Read-only first login checklist (owner or delegated read access)

1. Open https://search.google.com/search-console/ and review the existing property selector. Record whether both nosmotechnology.co.uk and nosmo.tech are present, property type and role. Do not remove or add properties during the read-only phase. Domain properties cover protocols/subdomains; URL-prefix properties only cover their exact prefix. If absent, request owner-granted access to an existing verified property; if none exists, stop for approval. DNS verification is outside current scope.
2. On the destination property's Sitemaps report, inspect the existing record for https://nosmotechnology.co.uk/sitemap.xml; capture status, last read and discovered pages. Check Pages report and the examples for redirect exclusions. Expected redirects of the alias are not an error to force-index; only index intended destination URLs. Do not click Validate Fix or Request Indexing during this read-only phase.
3. Inspect each of the five exact storefront URLs below in Google URL Inspection. Record indexed result, last crawl, user canonical, Google-selected canonical, crawl/index permission and sitemap discovery. Separately record live test if permitted; passing live test is not evidence of actual indexing.
4. Open https://www.bing.com/webmasters/ and inspect existing property list, ownership status and current sitemaps. If the canonical property is already verified, use URL Inspection and Search Performance; if missing, stop for owner approval. No changes to connections in this run.
5. If owner later approves onboarding, Bing can import an already-verified Search Console property. Review permission screen; choose only the canonical property, and review any sitemaps automatically imported. Import grants Bing ongoing access for verification and sitemap syncing, so it is not a read-only operation. Alternative: manual verification with a separately approved method; no DNS changes under this task. If the sitemap is not already imported/submitted, obtain explicit approval and submit canonical sitemap once. Do not submit alias URLs or repeatedly request indexing. No IndexNow key or API integration yet.
6. Read Bing URL Inspection for the same five pages: Index, SEO, Markup and Live URL. Distinguish actual index state from crawlability. Record search performance when present; new properties need time to collect data.

## 3. Inspection worklist and first baseline

All rows below: live content read and self-canonical matched on 11 December; actual Google and Bing indexing UNKNOWN.

| URL | Google indexed | Google selected canonical | Bing indexed |
|---|---|---|---|
| https://nosmotechnology.co.uk/assets/apparel/crew/ | UNKNOWN | UNKNOWN | UNKNOWN |
| https://nosmotechnology.co.uk/assets/apparel/crew/multibrand.html | UNKNOWN | UNKNOWN | UNKNOWN |
| https://nosmotechnology.co.uk/assets/apparel/crew/hi-vis.html | UNKNOWN | UNKNOWN | UNKNOWN |
| https://nosmotechnology.co.uk/assets/apparel/crew/gloves.html | UNKNOWN | UNKNOWN | UNKNOWN |
| https://nosmotechnology.co.uk/assets/apparel/crew/crew-packs.html | UNKNOWN | UNKNOWN | UNKNOWN |

For the first private export use 13 November–10 December 2026 (28 calendar days; flag incomplete days or choose the latest 28 final-data days and record the actual range). Google: Search results, Web, United Kingdom, page contains /assets/apparel/crew/; export Pages and Queries separately, plus an unfiltered property totals baseline. Bing: use same date range where available, Web and Chat source separately labelled, pages/keywords and crawl/indexing data; do not treat Bing mixed sources as Google Web equivalent. If a UK filter is not offered, label geographic scope ALL/UNKNOWN; do not claim UK-only. Save actual exports in approved private storage, not GitHub.

Capture private weekly aggregate: date range, engine, property, scope, clicks, impressions, CTR, average position, indexed inspected URLs, qualified enquiries and confirmed orders (sales from approved order records only). CTR = clicks / impressions when impressions >0; otherwise N/A. Do not add CTR or average position across engines. Keep denominators and missing data explicit. The public template has no commercial metrics.

## 4. UK competitor evidence and search opportunities (11 December)

- https://www.workwearexpress.com/trades/construction-workwear — construction-focused hub with distinct clothing categories, branding and trade-relevant navigation.
- https://www.myworkwear.co.uk/bundles — bundle groupings by garment/use and team-oriented FAQs.
- https://www.theworkwear.uk/personalised-workwear/team-workwear-bundles/ — team bundles with distinct products and visible purchase paths.

Bing Keyword Research supports country, language, device and time filters. Once available, check UK / English / all devices / last three months for: personalised construction workwear, branded workwear UK, workwear crew packs, hi vis workwear UK, joiner trousers and work glove packs. Record actual reported volume and date, not guesses. Prioritise crew-pack quote intent (not an unverified buy-now offer), then verified individual product landing pages. Compare first-party data and buyer intent before any copy changes; do not create thin keyword variants or make stock/certification claims. Current competitor observations describe their public page structure, not comparative rankings.

## 5. Acceptance and handoff

- PASS: source sitemap uniqueness, HTTPS host, shop count, no listed disallow prefix overlap.
- PASS: public sitemap and robots read, five public shop self-canonicals checked.
- BLOCKED: authenticated ownership, coverage, query data and live HTTP header chain; no submission performed.
- Next: KPI-01 private baseline collection template / measurement specification, or other unoccupied READY task if account access remains blocked. User action: open already verified Google property and Bing, review read-only access and provide private exports or delegated access; obtain approval before import or submission.
- Scope: this branch contains documentation and a blank public template only; no storefront code changes.

## Official sources (checked 11 December)
- Google property types: https://support.google.com/webmasters/answer/34592?hl=en
- Google URL Inspection: https://support.google.com/webmasters/answer/9012289/
- Google performance and filters: https://support.google.com/webmasters/answer/7576553?hl=en-GB and https://support.google.com/webmasters/answer/17011165?hl=en
- Bing site import and verification: https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b
- Bing sitemaps: https://www4.bing.com/webmasters/help/sitemaps-3b5cf6ed
- Bing inspection: https://www.bing.com/webmasters/help/url-inspection-55a30305
- Bing search performance: https://www.bing.com/webmasters/help/search-performance-c680da36
- Bing keyword research: https://www.bing.com/webmasters/help/keyword-research-628070b6
