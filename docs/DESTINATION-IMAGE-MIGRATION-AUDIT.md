# Destination Image Folder Migration — Audit Log

Branch: `feature/destination-image-folders`
Base: `main`
Scope: 61 Destination pages only. City Explorer (30 pages) is explicitly out of scope.

## Safety status
- No existing image files have been deleted, renamed, or moved.
- No production image paths have been changed.
- This is a source inventory and migration plan only; do not treat it as a completed migration.
- Do not merge until all references are migrated and the production build passes.

## Dumas Beach — verified first-pass inventory

Destination slug: `dumas-beach`

### Hero and gallery
- `src/data/destinations.js`: Dumas record currently has `image: null`.
- `src/lib/images.js`: gallery key `dumas-beach` maps to `/images/dumas-beach.webp`.
- `GALLERY['dumas-beach']` contains only `dumas-beach`.
- Both `public/images/dumas-beach.webp` and its small copy `public/images/dumas-beach-sm.webp` exist.
- Because the destination record's image is null, the Dumas hero is not currently configured with a dedicated hero image through the destination data. Do not assume the gallery image is automatically the hero.

### Main attractions — source code behavior
`src/components/dumas-cards.js` generates a primary image path as:
`/images/<destination-slug>-att-<normalized-English-attraction-name>.webp`

Current Dumas attraction labels and generated paths:

| Existing attraction label | Generated primary path | File currently present? | Legacy fallback |
|---|---|---:|---|
| Black-sand shoreline | `/images/dumas-beach-att-black-sand-shoreline.webp` | No | `/images/dumas-att-shoreline.webp` exists |
| Sunset views | `/images/dumas-beach-att-sunset-views.webp` | No | None matched |
| A walk along the shore | `/images/dumas-beach-att-a-walk-along-the-shore.webp` | No | None matched |
| Dumas village and local snacks | `/images/dumas-beach-att-dumas-village-and-local-snacks.webp` | No | None matched |
| Suvali Beach (nearby coastal stop) | `/images/dumas-beach-att-suvali-beach-nearby-coastal-stop.webp` | No | None matched |

Existing legacy Dumas attraction files confirmed in `public/images/`:
- `dumas-att-shoreline.webp`
- `dumas-att-ganesh-temple.webp`
- `dumas-att-seafront.webp`
- `dumas-att-snack-stalls.webp`

Important: the current card code only chooses a legacy fallback when the English attraction label starts with a key in `LAYOUT['dumas-beach'].cards`. The only current label that matches is `Black-sand shoreline` → `dumas-att-shoreline.webp`. The other three legacy files are not currently selected by the present five attraction labels. Do not silently reassign them to unrelated attractions.

### Nearby attractions
- `src/components/destination.js`: `baseOf(d)` uses `rich[d.slug]` if present; otherwise it creates `nearby: []`.
- `src/data/rich.js` has no `dumas-beach` rich-data entry.
- `src/data/overrides.json` has no Dumas override.
- Therefore Dumas currently has no nearby attraction cards rendered from its data.
- `NEARBY_PHOTOS` in `src/components/dumas-config.js` defines shared nearby-photo mappings, and the corresponding image files exist, but these are not currently used by Dumas because its nearby list is empty. Keep these shared files in place; do not move them into Dumas' folder without confirming their other references.

Existing shared nearby image files confirmed:
- `dumas-near-castle.webp`
- `dumas-near-sneh.webp`
- `dumas-near-suvali.webp`
- `dumas-near-hazira.webp`
- `dumas-near-ubharat.webp`
- `dumas-near-science.webp`
- `dumas-near-chintamani.webp`
- `dumas-near-sarthana.webp`
- `dumas-near-bardoli.webp`
- `navsari-city.webp`

These are shared lookup entries, not evidence that Dumas currently displays those cards.

## Proposed Dumas folder structure

```
public/images/destinations/dumas-beach/
  hero/
  main-attractions/
  nearby-attractions/
  gallery/
```

### Candidate file mapping — pending final reference audit
- `public/images/dumas-beach.webp` → `gallery/dumas-beach.webp`
- `public/images/dumas-beach-sm.webp` → retain as the gallery thumbnail only if the small-image helper remains in use; otherwise document its new thumbnail path.
- `public/images/dumas-att-shoreline.webp` → `main-attractions/black-sand-shoreline.webp` (only current matched legacy card fallback).
- The remaining three legacy attraction images require content/key confirmation before assigning them.
- No current Dumas nearby files should be moved yet: Dumas nearby list is empty and the shared photo map may be used by other destination pages.

This is a proposed mapping, not a file operation. All current files remain in their original locations.

## Required before changing code or moving assets
1. Trace all usages of the shared `NEARBY_PHOTOS` map and each image filename across the repository.
2. Verify whether the generated Dumas main-attraction filenames are referenced by other code or are simply missing assets.
3. Decide whether Dumas should receive a dedicated hero image or intentionally continue without one.
4. Confirm the intended subjects for the three currently unused legacy attraction files.
5. Produce a final source-path → destination-path manifest with reference counts.
6. Migrate paths and files together in a reversible commit; preserve compatibility for every other destination using shared image files.
7. Run image-reference checks, Dumas English/Gujarati route checks, and a production build.

## Explicit exclusions
- Do not modify the 30 City Explorer pages or `public/images/cities/`.
- Do not bulk-move the other 60 destinations until the Dumas pilot is validated.
- Do not delete old files before all old and new references are verified.


## Dumas pilot — second source-code trace (2026-12-30)

### Confirmed shared-component behavior
- `src/components/destination.js` renders `DumasNearby` for every destination marked `isNew`, not only Dumas Beach.
- `DumasNearby` in `src/components/dumas-cards.js` first tries a destination-specific generated path (`/images/<slug>-near-<normalized-name>.webp`) and then falls back to the shared `NEARBY_PHOTOS[English name]` map.
- `NEARBY_PHOTOS` is declared once in `src/components/dumas-config.js`; its entries include Dumas, Navsari, Surat-area places, Gira Waterfall, Somnath and Gir.
- This proves the nearby-photo map is shared by a reusable destination component. A photo in that map must not be moved into the Dumas-only folder unless every page that can request that English name has a replacement path or a retained shared copy.
- Dumas itself still has `nearby: []`; therefore these nearby fallback images are not currently displayed on Dumas.

### Main-attraction fallback behavior
- The generated attraction URL is selected first, even if that file is missing.
- The legacy `LAYOUT[slug].cards` photo is stored as `data-fallback` and used only after the browser reports an image error.
- For Dumas, only `Black-sand shoreline` matches the legacy `Black-sand` key. The keys `Dariya`, `Seafront`, and `Local snack` do not match the other current Dumas attraction labels.
- Therefore the four legacy files cannot all be treated as active Dumas card images. The three unmatched files need subject verification before reassignment.

### Pilot decision
- Do not move any nearby image in this step.
- Do not rename or delete any existing image.
- Keep the four legacy Dumas attraction files at their current paths until a visual/content check establishes their intended use.
- The first safe implementation unit is the Dumas gallery pair and the single confirmed shoreline fallback, but these must be migrated with matching code-path updates and an explicit compatibility decision for thumbnail generation.
- Dumas hero remains undecided because `destinations.js` currently sets its `image` to null. The gallery image must not be silently promoted to hero.

### Remaining blocker before file operations
Repository-wide usage counts for individual `NEARBY_PHOTOS` keys and old image URLs are not yet proven by the available code-search results. A complete local checkout/code scan (or reliable GitHub code-search output) is required before any shared asset is relocated. Next implementation task: prepare a path manifest and automated checks for missing image URLs, while leaving shared source assets untouched.
