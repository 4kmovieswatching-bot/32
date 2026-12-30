# Destination image filename guide

This guide applies to the 61 Destination detail pages. It does not change City Explorer pages.

## Main Attraction and Nearby Attraction card folders

Use the destination-specific folders:

- Main Attraction: `public/images/destinations/<destination-slug>/main-attractions/<attraction-slug>.webp`
- Nearby Attraction: `public/images/destinations/<destination-slug>/nearby-attractions/<attraction-slug>.webp`

The page uses the destination URL slug. The attraction filename is generated from the English attraction name:
- Remove parenthetical distance or note text.
- Convert letters to lowercase.
- Convert `&` to `and`.
- Replace spaces and punctuation with hyphens.
- Remove leading/trailing hyphens.

Examples:
- Surat City — Dumas Beach: `public/images/destinations/surat-city/nearby-attractions/dumas-beach.webp`
- Dumas Beach — Black-sand shoreline: `public/images/destinations/dumas-beach/main-attractions/black-sand-shoreline.webp`

### Surat City exact filenames

Surat City uses a special exact filename map in `src/components/dumas-cards.js`. Keep these filenames exactly as committed:

- `surat-castle-old-fort.webp`
- `gopi-talav-and-lakefront.webp`
- `dutch-and-armenian-cemeteries.webp`
- `chintamani-jain-temple.webp`
- `science-centre-surat-and-planetarium.webp`
- `sardar-vallabhbhai-patel-museum-at-science-centre.webp`
- `tapi-riverfront-and-cable-stayed-bridge.webp`
- `sarthana-nature-park.webp`

Place them in `public/images/destinations/surat-city/main-attractions/`.

## Image priority and fallback

- Destination attraction cards first try the destination-specific generated path.
- If the generated photo is missing or fails, the card tries its existing explicit or legacy root-level fallback.
- If no image is available, the card falls back to its icon/name style; a broken image should not remain visible.
- Dumas Beach has explicit attraction image paths in `src/components/dumas-config.js`.
- Hero and Gallery images are controlled separately by `src/lib/images.js` (`IMG` and `GALLERY`). Their existing paths may be root-level or subfolder paths; do not rename or move them without updating the mappings.

## Keep City Explorer separate

City Explorer stop images use:

`public/images/cities/<city-slug>/<stop-id>.webp`

For example: `public/images/cities/surat/surat-fort.webp`.

Do not put City Explorer images in Destination folders, and do not put Destination images in `public/images/cities/`.

## File format

Use real WebP files for new attraction-card photos. Do not simply rename JPG/PNG files to `.webp`.
