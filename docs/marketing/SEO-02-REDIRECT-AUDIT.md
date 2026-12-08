# SEO-02 — public redirect audit, 2026-12-08

Status: BLOCKED for exact live HTTP header verification. Read-only checks and redirect acceptance matrix prepared. No DNS or deployment changes.

## Evidence today
- HTTPS canonical root returned homepage content: https://nosmotechnology.co.uk/
- HTTP canonical root resolved to the HTTPS homepage in the public web fetch. Exact intermediate status codes unavailable.
- Following the homepage Shop link returned public storefront content at https://nosmotechnology.co.uk/assets/apparel/crew/ ; the public fetch initially failed when directly opening this URL. This is a tool discrepancy, not proof of downtime.
- Direct web fetches of nosmo.tech (HTTP/HTTPS), its www HTTPS variant, the other www HTTPS variant, and the short-domain shop did not resolve in the research interface. A network shell attempt for both HTTPS roots failed at DNS resolution in that environment (curl exit 6). No claim of website DNS outage.
- Search Console's redirect notification is known, but no authenticated URL inspection/Pages export or performance metrics were available. Public search results are not a substitute for Search Console.
- Previous day's audit observed the short domain pointing to the longer domain. This has not been reconfirmed at header level today.

## Proposed target, pending owner approval
Keep the existing CNAME host for now: https://nosmotechnology.co.uk. Use a permanent server-side 301 or 308 when moving alternate URLs permanently, with path and query preserved. For each of the four host variants and both schemes, root, shop directory and Crew Packs must resolve to the equivalent canonical HTTPS URL; canonical URLs should return 200 directly. Alternate URLs should have one redirect when possible. Never redirect every shop URL to homepage. Avoid redirect loops, TLS errors and redirect chains. Confirm domain ownership and TLS for all variants. Do not remove private preview exclusions.
- / -> https://nosmotechnology.co.uk/
- /assets/apparel/crew/ -> https://nosmotechnology.co.uk/assets/apparel/crew/
- /assets/apparel/crew/crew-packs.html -> https://nosmotechnology.co.uk/assets/apparel/crew/crew-packs.html

## Reproducible test
Run `bash scripts/marketing/check-public-redirects.sh` from a network-enabled terminal; 24 GET checks, no credentials. It logs all response status and Location headers, final URLs and failures, without response bodies. Full probe not executed here due DNS restriction. Compare the output against the target matrix above; also verify a harmless test query string survives, canonical metadata, robots directives, sitemap and the Search Console live URL test. Do not publish raw headers containing cookies or tokens. The script filters headers to status and Location only.

## Integration blocker
Production main has advanced since the SEO-01 patch and includes changes to the storefront. Before approval, rebuild SEO-01 metadata additions against the current main and verify public category pages independently, without overwriting product work or touching PR #52.

Sources: https://developers.google.com/search/docs/crawling-indexing/301-redirects and https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes ; public site URLs above.
