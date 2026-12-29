# Destination image filename guide

This guide applies to the 61 Destination detail pages. It does not change City Explorer pages.

## Folder

Put destination attraction photos in:

`public/images/`

Use WebP files (`.webp`) and keep filenames lowercase.

## Main Attraction images

Use this filename pattern:

`<destination-slug>-att-<attraction-slug>.webp`

Examples:

- `dumas-beach-att-black-sand-shoreline.webp`
- `surat-city-att-dumas-castle.webp`
- `saputara-att-saputara-lake.webp`

## Nearby Attraction images

Use this filename pattern:

`<destination-slug>-near-<nearby-place-slug>.webp`

Examples:

- `surat-city-near-dumas-beach.webp`
- `surat-city-near-navsari-town.webp`
- `dumas-beach-near-suvali-beach.webp`

## How names are converted

Start with the attraction's English name shown on the page:

- Convert letters to lowercase.
- Replace spaces and punctuation with hyphens.
- Convert `&` to `and`.
- Ignore text in parentheses, such as `(nearby stop)`.

For example, `Black-sand shoreline` becomes `black-sand-shoreline`.

The destination part must use the exact destination slug from the page URL, for example `surat-city` or `dumas-beach`.

## Important

- Do not rename the destination slug.
- Keep the existing image mappings; they take priority over the automatic filename pattern. To replace an already mapped photo, upload the replacement using its current filename. Use the patterns above for new or currently unmapped attraction photos.
- If an image file is not present, its card falls back to the existing icon/name style. A broken image should not remain visible.
- Uploading a correctly named file into `public/images/` is enough for the automatic filename pattern; no per-page code edit is required.
- This guide covers Main Attractions and Nearby Attractions. Hero and Gallery images continue using their existing mappings.
