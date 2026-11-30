# NOSMO interactive crew showroom

Owner direction recorded 30 November 2026. This is the next product phase, not an implemented feature.

## Experience

The shop opens on a complete construction crew in the same timber-frame workshop as the Carbon Flow campaign. Each person wears a different genuine NOSMO outfit. Customers click a person to select them, rotate that person as in a game and change the top, trousers and footwear. The selected outfit shows actual product names, variants and prices and can lead into the existing shopping flow.

Keep the original NOSMO identity, readable logo and Mandatory / Professional / Quantum collections. Use the current campaign at `assets/apparel/crew/photos/mandatory-09-carbon-flow/campaign.webp` as the art-direction reference. The initial static photograph is not a rotatable model.

## Delivery phases

1. A crew photograph with accessible, labelled hotspots. Selection opens the existing product/outfit panel; keyboard and touch alternatives work without interacting with the image.
2. A single-person outfit viewer using consistent front, side and back assets for each supported garment combination. Clearly describe available views; do not claim arbitrary 3D rotation from a single photo.
3. A true 3D viewer with a reusable rigged worker, separately fitted garments and shoes, original print textures and controlled lighting. Drag to rotate, tap category to change an item, preserve selections when returning to the crew.

The existing shop and checkout can remain. Build the viewer as a separate front-end module with a catalogue adapter; there is no need to rebuild the complete commerce system. Choose and verify the rendering library when implementation starts. Asset creation, garment fit and reliable mapping to actual SKUs are the main preparation tasks.

## Required assets and data

- Several distinct workers with permission to use their likeness, or clearly identified visualisations.
- Exact garment and footwear geometry or consistent multi-angle imagery, with documented usage rights.
- Original NOSMO SVG/print textures and approved placement per SKU; preserve reflective tapes and garment details.
- Product/variant IDs, size and colour mappings, verified price, fulfilment status and purchase URL for each selectable item.
- A lightweight phone fallback and a static shop path if the viewer cannot load.

## Acceptance criteria

- Every selectable outfit maps to the actual catalogue; unavailable items cannot become purchasable through the viewer.
- Selecting one person does not change another person's outfit.
- Rotation and clothing changes work on touch, mouse and keyboard, including Samsung Fold layouts.
- Front and back print positions remain consistent across views, with no fabricated safety/certification claims.
- Size, colour, quantity and price are confirmed in a conventional product panel before checkout.
- A static fallback remains usable while large assets load or reduced motion is enabled.

No budget, 3D modelling service or paid asset purchase has been authorised by this concept record.
