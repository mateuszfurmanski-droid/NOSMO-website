# NOSMO Work Apparel — team handoff 2026-12-07
## Scope and release controls
B2B priority with single-item sales retained when supplier confirms direct UK fulfilment. No stock purchases, no spend, no production deployment, no changes to PR #52. Development branch: catalogue-trades-gloves-20261207.
## Completed code (not browser tested)
- Sticky Back / Home / Menu and history pushState/popstate; mobile cart retained.
- 8 Portwest glove references; dual single/bulk enquiry; 12 trade groups.
- Brands catalogue: 8 DASSY and 6 Portwest references, enquiries only. Existing products and prices retained.
## Team assignments
- GPT: catalogue and navigation, browser regression (360px, Fold, desktop; Back from Home→Trousers→Brands, Android back, direct category links, dialogs, cart, forms), verify public URL before deployment. Do not activate unconfirmed SKUs.
- Claude: consolidate supplier correspondence and quotations; MyWorkwear (Portwest), Strauss, Kingston, Fabryx/LEO, Supertouch, DASSY UK official dealers (Granite, V4G, TWS), other existing leads. Per SKU: wholesale price, VAT, single and bulk quantities, shipping, white-label, stock, returns, tracking, reseller permission, image rights, declaration of conformity. No paid orders.
- Muse: source permitted real manufacturer images, 3–5 views per SKU; consistent background, no synthetic PPE product depiction or modification of reflective tape. Coordinate filename/SKU with GPT.
- Dot: reconcile task progress and blockers, avoid duplicate edits/requests; do not describe untested or unpublished changes as live.
## Reference sources
https://www.dassy.eu/en-gb/Find_us/Online_Shops/
https://www.dassy.eu/en-gb/Workwear/work-trousers/?p=all
https://www.dassy.eu/en-gb/Workwear/work-trousers/p/LIVERPOOL/
MyWorkwear Gmail thread 1a2015772e39c0eb.
## Next release gate
Verified photos, stock/terms, price including delivery, model-level PPE checks, mobile browser tests, explicit publication approval.
