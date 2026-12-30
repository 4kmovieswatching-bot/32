# Gujarat Travel Assistant — Master Image Upload Guide

This is the single reference for adding photographs without breaking the 61 Destination pages or 30 City Explorer pages.

## Keep Destination and City Explorer images separate

The project has two different image systems. Do not mix their folders or filenames.

### 1. Destination detail pages (61 pages)

Destination pages use both explicit image mappings and generated attraction-card paths.

**New Main Attraction and Nearby Attraction card photos:**

- Main attraction: `public/images/destinations/<destination-slug>/main-attractions/<attraction-slug>.webp`
- Nearby attraction: `public/images/destinations/<destination-slug>/nearby-attractions/<attraction-slug>.webp`

The Destination card component checks these destination-specific paths first. If a file is missing, it can fall back to an existing explicitly mapped or legacy root-level image. A missing photo falls back to the card's icon/name style; it must not leave a broken image visible.

For the attraction filename, use the English attraction name shown on the Destination page:
- Remove any parenthetical distance or note.
- Convert to lowercase.
- Convert `&` to `and`.
- Replace spaces and punctuation with hyphens.
- Use a real WebP file, not a renamed JPG/PNG.

Examples:
- `public/images/destinations/surat-city/main-attractions/surat-castle-old-fort.webp`
- `public/images/destinations/surat-city/nearby-attractions/dumas-beach.webp`
- `public/images/destinations/dumas-beach/main-attractions/black-sand-shoreline.webp`

**Special Surat City filenames:** Surat has an exact filename map in `src/components/dumas-cards.js`. Use the exact names already committed in `public/images/destinations/surat-city/main-attractions/`; do not replace them with guessed `-att-` names.

**Existing hero and gallery images:** these are controlled by `src/lib/images.js` (`IMG`, `GALLERY`, focal-position maps and thumbnail mappings). Their current paths may be root-level or destination-subfolder paths. Do not move or rename them unless every mapping is updated and tested in one coordinated change.

### 2. City Explorer pages (30 pages)

**Upload location:** `public/images/cities/<city-slug>/<stop-id>.webp`

The City Explorer builds this path from the city's `CITY_META.slug` and each stop's `stop.id`. The exact stop ID matters; do not guess a filename from the displayed attraction name.

Examples:
- `public/images/cities/surat/surat-fort.webp`
- `public/images/cities/ahmedabad/sabarmati-ashram.webp`

City Explorer image fallback order:
1. City-specific file at the path above.
2. Existing `stop.image` from the city data (some are external image URLs).
3. Existing MapPin/icon fallback.

A missing City photo should not break the City page.

### 3. City cover photos are not City stop photos

The 30 City listing/cover photos use root-level paths such as:
- `public/images/surat-city.webp`
- `public/images/ahmedabad-city.webp`

Keep these files in `public/images/`. Do not move them into `public/images/cities/<city-slug>/`; that folder is for individual City Explorer stops.

### 4. Shared images

Logos, banners, category images, some legacy destination photos and thumbnail variants also have code references under `/images/...`. Keep their current paths. Do not rename or delete existing files as part of a normal photo upload.

## Safe upload checklist

Before uploading:
- Confirm whether the photo belongs to a Destination hero/gallery, Destination attraction card, City Explorer stop, or City cover.
- Use the exact destination slug or City stop ID from the source data.
- Convert the photo to a real WebP file; do not only rename a JPG/PNG extension.
- Use descriptive, lowercase, hyphen-separated filenames.
- Avoid spaces, duplicate suffixes such as `(1)`, and ambiguous names.

After uploading:
- Confirm the file is committed under the exact path.
- Confirm the path matches the generated or explicitly configured path.
- Check the affected English and Gujarati page.
- Run the production build and inspect the deployed page before treating the upload as complete.

## Current repository snapshot (2026-12-30)

- 61 Destination detail pages and 30 City Explorer city-data modules exist.
- Destination attraction cards support per-destination `main-attractions/` and `nearby-attractions/` folders, with legacy image fallbacks.
- City stop-specific image files are not yet present under `public/images/cities/`; current city data supplies fallback image URLs or the icon fallback.
- City cover files remain in the root image folder.

## Folder migration policy

Do not bulk-move the existing root images. Destination hero/gallery images and older cards still rely on explicit or legacy root-level paths. New Destination attraction-card photos should use the destination-specific folders above; existing files should remain where they are until a complete reference migration is planned and tested.

**Never delete the existing `public/images/` contents to start over.** Add new photos alongside the current files using the matching rules above.
