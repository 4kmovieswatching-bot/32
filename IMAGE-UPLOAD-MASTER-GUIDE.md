# Gujarat Travel Assistant — Master Image Upload Guide

This is the single reference for adding photographs without breaking the existing 61 Destination pages or 30 City Explorer pages.

## Important: keep the two systems separate

The project currently uses two different image systems. Do not mix their folders or filenames.

### 1. Destination detail pages (61 pages)

**Current upload location:** `public/images/` (the existing root image folder).

Destination hero, gallery, card, attraction and nearby images currently use root-level paths. The Destination detail component also has explicit mappings and special nearby-photo configuration. Keep all existing Destination files in this location unless a future code migration updates every reference in one tested change.

For the automatic attraction filename convention, use:

- Main attraction: `<destination-slug>-att-<attraction-slug>.webp`
- Nearby attraction: `<destination-slug>-near-<attraction-slug>.webp`

Examples:

- `public/images/surat-city-att-surat-castle.webp`
- `public/images/surat-city-near-navsari-town.webp`
- `public/images/somnath-att-somnath-jyotirlinga-temple.webp`

Use the actual Destination URL slug and the attraction name shown on that page. Lowercase, use hyphens, convert `&` to `and`, and omit distance notes in parentheses.

### 2. City Explorer pages (30 pages)

**Upload location:** `public/images/cities/<city-slug>/<stop-id>.webp`

The City Explorer builds this path from the city's `CITY_META.slug` and each stop's `stop.id`. The exact stop ID matters; do not guess a filename from the displayed attraction name.

Examples:

- `public/images/cities/surat/surat-fort.webp`
- `public/images/cities/ahmedabad/sabarmati-ashram.webp`

City Explorer image fallback order:

1. City-specific file at the path above.
2. Existing `stop.image` from the city data.
3. Existing MapPin/icon fallback.

A missing City photo should not break the City page.

### 3. City cover photos are not City stop photos

The 30 City listing/cover photos currently use root-level paths such as:

- `public/images/surat-city.webp`
- `public/images/ahmedabad-city.webp`

Keep these existing files in `public/images/`. Do not move them into `public/images/cities/<city-slug>/`; that folder is for individual City Explorer stops.

### 4. Shared images

Existing logos, banners, category images, destination hero/gallery images, and thumbnail variants also have code references under `/images/...`. Keep their current root paths. Do not move or rename them as part of a normal photo upload.

## Safe upload checklist

Before uploading:

- Confirm whether the photo belongs to a Destination page, a City Explorer stop, or a City cover.
- Use the exact slug/stop ID from the relevant source data or guide.
- Convert the photo to a real WebP file; do not only rename a JPG/PNG extension.
- Use descriptive, lowercase, hyphen-separated filenames.
- Avoid spaces, duplicate suffixes such as `(1)`, and ambiguous names.

After uploading:

- Confirm the file is committed under the exact path.
- Check that the path matches the page's generated or configured path.
- Check the affected English and Gujarati page.
- Run the production build and inspect the deployed page before treating the upload as complete.

## Current repository snapshot (2026-12-30)

- 61 Destination detail pages are a separate system from City Explorer.
- 30 City Explorer city-data modules exist under `src/data/*Data.js`.
- The repository currently contains 183 files under `public/images/`.
- No City stop-specific image files currently exist under `public/images/cities/`.
- City cover files already exist in the root image folder.
- The existing Destination guide intentionally keeps Destination images in `public/images/`.

## Folder reorganization is intentionally deferred

A future structure such as `public/images/destinations/`, `public/images/cities/`, and `public/images/common/` may be cleaner, but moving the existing 183 assets now would break current hard-coded and generated `/images/...` paths unless every reference is migrated together. This guide therefore documents the safe current upload paths; it does not silently move or rename existing files.

**Never delete the existing `public/images/` contents to start over.** Add new photos alongside the current files using the matching rules above.
