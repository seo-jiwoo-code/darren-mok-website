# Darren Mok: Design Fabrication website, v1 strategy

## Positioning
**"We make the difficult things."**
Darren is the fabrication partner that designers, artists, brands and institutions turn to when a piece is too unusual, too detailed or too one-off for a standard contractor. The range of projects is his strength, so the site does not apologise for it: the common thread is difficulty, not a particular product type.

- **Who it's for:** interior designers and architects, artists who need their work made, brands and event agencies (booths, pop-ups), hotels, F&B and museums.
- **What should make him memorable:** no-nails joinery, recycled-material art, heritage miniatures, sculpted relief. Lead with the hardest work.
- **Tone:** plain, confident, workshop-honest. No agency buzzwords.

## Site structure (one page for now; can grow into project pages later)
1. Hero: headline, one-line proof, CTA
2. Category strip: Furniture / Sculptures / Set builds / Everything else (each one filters the grid)
3. Selected work: filterable grid, with a pop-up per project (photos, client, story, scope)
4. Client list
5. How we work: Brief, Work it out, Build, Install, plus "Who comes to us"
6. About Darren
7. Contact: WhatsApp + email

## Photo → project mapping
| File | Project | Category |
|---|---|---|
| photo_…14-52-37 | Asian Civilisations Museum pagoda joinery (no nails/screws) | Sculptures |
| photo_…14-52-39 | Durian stand display (99 Old Trees) | Furniture |
| photo_…14-52-41 | DBS office artwork, recycled-material city map | Sculptures |
| photo_…14-52-43 | 明德正心 carved signboard, Dunman High School | Everything else |
| photo_…14-52-45 + WhatsApp 14.32.37 | Michelin restaurant relief wall mural (same piece) | Sculptures |
| photo_…14-52-53 | Slatted reception counter, client unknown | Furniture |
| WhatsApp 14.34.40 | Hotel Jen (Somerset) mural, phone screenshot | Sculptures |
| WhatsApp 14.36.32 / 14.36.33 | Goodwood Park Hotel heritage dioramas | Set builds |
| WhatsApp 14.51.03 | Anya Active booth | Set builds |
| (none) | **The Kirin project**: no photo yet | n/a |

## Open questions for Darren
See the chat summary. Everything marked TBC in `site/js/projects.js` and the placeholders in `site/index.html` need answers.

## v2 design direction (13 Dec 2026)
- Personal brand: **Darren Mok**, not a company name.
- Minimal and image-led: full-screen photos you scroll through (each one pins and the next slides over it), very little text.
- Palette "Darren 2": #32292F plum (base), #575366 dusk, #6E7DAB blue (accent), #D1E3DD mist (text / light section).
- Type: Cormorant (light serif display) + Jost (small spaced capitals).
- Top slides are set in `STACK` at the bottom of `site/js/projects.js`.
