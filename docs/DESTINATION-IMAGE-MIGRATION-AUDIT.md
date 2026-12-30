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
- Although the destination record's `image` is null, `destination.js` falls back to `IMG[d.slug]`; the Dumas image key therefore currently supplies both the Dumas hero background and the gallery photo. The same image is intentionally retained for both roles after migration.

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
- The Dumas gallery image is also the current hero fallback through `IMG[d.slug]`; both uses are migrated together to the new gallery path.
- The shoreline fallback is migrated to the new `main-attractions` path. The generated primary attraction path remains unchanged and is still tried first; if absent, the new legacy fallback is used.
- The small gallery copy is migrated alongside the full-size file. The `HAS_SMALL` lookup is updated so card thumbnails can derive the new `-sm.webp` path.

### Migration performed on the feature branch
- Moved the Dumas full-size gallery/hero image to `public/images/destinations/dumas-beach/gallery/dumas-beach.webp`.
- Moved its small copy to `public/images/destinations/dumas-beach/gallery/dumas-beach-sm.webp`.
- Moved the confirmed Black-sand shoreline fallback to `public/images/destinations/dumas-beach/main-attractions/black-sand-shoreline.webp`.
- Updated `src/lib/images.js` and `src/components/dumas-config.js` to point to the new locations in the same commit.
- No shared nearby image or the three unverified legacy attraction images were moved.
- The original root-level paths were removed in the same Git tree commit as the new paths and code references, so the feature branch has no intermediate broken-path commit.

### Validation still required
- Verify all new image URLs return successfully and confirm their decoded formats.
- Run the production build and route checks for Dumas English/Gujarati.
- Audit every remaining Dumas reference and shared image usage before moving any other assets.


### Post-migration verification (2026-12-30)
- Git tree inspection confirms all three target files exist and the three old root-level paths no longer exist.
- The image blob SHAs at the new paths match the original blobs, confirming the binary assets were moved without recompression or content loss.
- Important pre-existing file-format mismatch discovered: `dumas-beach.webp` begins with the PNG signature (`iVBORw0KGgo`), while the small copy and shoreline image have WebP signatures. The large image has been preserved byte-for-byte to avoid altering the user's photo, but its extension/MIME behavior must be tested in a browser. Prefer converting it to genuine WebP or renaming it to `.png` with matching references in a later explicit asset-format cleanup.
- No GitHub Actions workflow run was triggered for this commit; the repository workflow endpoint was unavailable and the commit has no associated push workflow runs. Production build, browser rendering, and English/Gujarati route tests remain unverified and must not be treated as passed.
