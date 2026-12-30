# Destination image filename guide

This guide applies to the 61 Destination detail pages. It does not change City Explorer pages.

## Folder structure

Keep Destination attraction images directly inside:

`public/images/`

Do not create a separate subfolder for each Destination. The filename itself identifies the destination and attraction.

## How to name an image

Use the destination URL slug, the image type, and the attraction's English name shown on the page:

- Main Attraction: `<destination-slug>-att-<attraction-slug>.webp`
- Nearby Attraction: `<destination-slug>-near-<attraction-slug>.webp`

For the attraction part:

- Convert letters to lowercase.
- Replace spaces and punctuation with hyphens.
- Convert `&` to `and`.
- Ignore text in parentheses, such as a distance or nearby-stop note.

Examples:

- Main Attraction, Surat City — Surat Castle: `surat-city-att-surat-castle.webp`
- Nearby Attraction, Surat City — Navsari Town: `surat-city-near-navsari-town.webp`
- Main Attraction, Somnath — Somnath Jyotirlinga Temple: `somnath-att-somnath-jyotirlinga-temple.webp`
- Nearby Attraction, Saputara — Sunrise Point: `saputara-near-sunrise-point.webp`

Full paths:

- `public/images/surat-city-att-surat-castle.webp`
- `public/images/surat-city-near-navsari-town.webp`
- `public/images/somnath-att-somnath-jyotirlinga-temple.webp`

## Image priority and fallback

- The correctly named automatic image is checked first.
- If it is missing or fails to load, the site tries the existing explicitly mapped image.
- If both images are unavailable, the card falls back to its icon/name style; a broken image should not remain visible.
- Hero and Gallery images keep their existing mappings.
- Do not rename or delete existing image files as part of this change.

## Keep City Explorer separate

City Explorer images use a different folder and naming rule:

`public/images/cities/<city-slug>/<stop-id>.webp`

For example: `public/images/cities/surat/surat-fort.webp`.

Do not put City Explorer images in the Destination root folder, and do not put Destination images in `public/images/cities/`.

## File format

Use real WebP image files. Do not simply rename JPG or PNG files to `.webp`; convert them to WebP first.
