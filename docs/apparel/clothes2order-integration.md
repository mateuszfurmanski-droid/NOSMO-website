# Clothes2Order — NOSMO fulfilment integration
Status: trade fulfilment enquiry and product quote sent. The API application requires separate submission and supplier review. Live ordering remains disabled.

## Onboarding
- Application: https://www.clothes2order.com/api_login.php
- Documentation: https://docs.clothes2order.com/
- Fulfilment overview: https://www.clothes2order.com/pages/api-guide
- Supplier requires existing order intake, JSON or XML integration, physical contact/returns address, customer service and technical capability. Complete registration with authorised business details and packing-slip logo. Account owner chooses password privately.
- API access is manually approved; supplier states no ongoing API fee and no minimum print/embroidery order. Confirm actual SKU prices, carriage, setup costs, turnaround, and invoice terms for NOSMO.

## Integration contract (proposed)
1. Import authenticated account's SKU/stock, pricing, position and destination feeds on server. Refresh stock feed no more frequently than its published 30-minute update schedule. Cache allowed images subject to supplier rights.
2. Map existing NOSMO product IDs to exact supplier SKU per colour and size; never infer from manufacturer model number. Preserve supplier-approved artwork ID, decoration method, dimensions and position.
3. Customer quote totals use verified supplier cost excluding VAT, decoration, shipping, applicable VAT treatment, and NOSMO margin. Do not expose wholesale feed.
4. Keep current crew request workflow; do not present a quote as a paid order. Introduce a separately authenticated server-side order service only after payment flow and approved artwork are ready.
5. Submit only test requests with Test-Mode: true to https://order.clothes2order.com/api/v1/orders after account approval. Verify responses and supplier SKU/position mapping; query status via https://order.clothes2order.com/api/v1/orders/fetch. Never place live orders during integration.
6. Store API key exclusively in server environment/secret store. Never commit key, pricing-feed secret URL, customer addresses or live credentials into this public repository. Use synthetic test customer information authorised by supplier.
7. Prevent duplicate fulfilment by unique NOSMO order reference and persisted submission status. On ambiguous timeout, look up status before retrying. Require manual release until test suite passes and owner explicitly enables production.
8. Return supplier tracking to NOSMO; keep customer communication and invoicing under NOSMO control. Confirm returns and parcel documents before first sale.

## Initial product mapping queue
| NOSMO candidate | Supplier SKU | Decoration status | Sales status |
|---|---|---|---|
| Quantum 09 non-PPE tee | Pending | Artwork proof pending | Quote only |
| NOSMO zip hoodie | Pending | Artwork proof pending | Quote only |
| Black work trousers | Pending | Exact garment, position and artwork pending | Quote only |
| Black PRO RTX Quarter Neck Zip Sweatshirt | RX305 (catalogue model) | Print or embroidery; confirm positions and sizes | Trade quote requested |
| Black Result Core Printable Softshell Bodywarmer | R232M (catalogue model) | Print or embroidery; confirm positions and sizes | Trade quote requested |
| Black Under Armour Storm SweaterFleece Quarter Zip | 1383256 (catalogue model) | Confirm co-branding, resale, and usable positions | Trade quote requested |
| LEO Newport Comfort EcoViz PB | Pending | Written post-decoration conformity and proof pending | Quote only |
| Portwest T501/PW370 or equivalent | Pending | Written post-decoration conformity and proof pending | Quote only |

Do not imply that ordinary silver-grey printing is retroreflective. Do not modify factory reflective tape, seams or protective areas. Each PPE SKU/colour/size must have documented approval for the proposed finished decoration before sale as certified PPE. Artwork previews are not production approvals.

## Release gates
- [ ] Account approved; test credentials configured privately
- [ ] Exact SKU/stock/pricing/position mapping obtained
- [ ] One-unit garment, print, delivery and returns terms verified
- [ ] Physical sample and artwork proof accepted
- [ ] PPE conformity evidence accepted where applicable
- [ ] Payment and duplicate-order safeguards tested
- [ ] Test order and tracking response validated
- [ ] Owner authorises live fulfilment explicitly

No account has been opened, no credential has been configured, and no order has been placed by adding this document.
