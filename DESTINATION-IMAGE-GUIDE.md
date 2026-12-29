# Destination image filename guide

This guide applies to the 61 Destination detail pages. It does not change City Explorer pages.

## Folder structure

Create one folder for each destination inside:

`public/images/`

Use the exact destination URL slug as the folder name. Put that destination's Main Attraction and Nearby Attraction photos inside its folder.

Example:

```text
public/
└── images/
    ├── surat-city/
    │   ├── dumas-beach.webp
    │   ├── navsari-town.webp
    │   └── surat-castle.webp
    ├── saputara/
    │   ├── saputara-lake.webp
    │   └── sunrise-point.webp
    └── somnath/
        ├── somnath-jyotirlinga-temple.webp
        └── triveni-sangam.webp
```

Use WebP files (`.webp`) and lowercase filenames.

## How to name an image

Use the attraction's English name shown on the destination page:

- Convert letters to lowercase.
- Replace spaces and punctuation with hyphens.
- Convert `&` to `and`.
- Ignore text in parentheses, such as `(nearby stop)`.

Examples:

- `Dumas Beach` becomes `dumas-beach.webp`.
- `Black-sand shoreline` becomes `black-sand-shoreline.webp`.
- `Governor’s Hill` becomes `governor-s-hill.webp` (punctuation becomes a hyphen).

The destination folder must use the exact destination slug from its page URL, for example `surat-city`, `dumas-beach`, or `saputara`.

## Main and Nearby Attractions

Both Main Attraction and Nearby Attraction images for a destination go in that destination's folder. The site looks for:

`/images/<destination-slug>/<attraction-slug>.webp`

For example:

- Main Attraction on Somnath: `public/images/somnath/somnath-jyotirlinga-temple.webp`.
- Main Attraction on Surat City: `public/images/surat-city/surat-castle.webp` (from `Surat Castle (Old Fort)`).
- Nearby Attraction on Surat City: `public/images/surat-city/navsari-town.webp`

## Important

- You only need to upload the correctly named image into the correct destination folder. No per-page code edit is required.
- The new destination-folder image is checked first. If it is missing, the site tries the older mapped image, so existing photos continue to work.
- If neither image exists, the card falls back to the existing icon/name style; a broken image should not remain visible.
- This guide covers Main Attractions and Nearby Attractions. Hero and Gallery images continue using their existing mappings.
- Do not rename or delete existing image files as part of this change.
