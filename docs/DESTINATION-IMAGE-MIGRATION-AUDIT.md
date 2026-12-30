# Destination Image Folder Migration — Audit Log

Branch: `feature/destination-image-folders`
Base: `main`
Scope: 61 Destination pages only. City Explorer (30 pages) is explicitly out of scope.

## Safety status
- No existing image files have been deleted, renamed, or moved.
- No production image paths have been changed.
- The migration is being staged destination-by-destination so existing pages keep working.
- Do not merge this branch until the complete reference audit and production build pass.

## Dumas Beach — first-pass source inventory

Destination slug: `dumas-beach`

### Existing hero/gallery source
- Destination data currently has `image: null`.
- `src/lib/images.js` maps gallery key `dumas-beach` to `/images/dumas-beach.webp`.
- `GALLERY['dumas-beach']` currently contains only `dumas-beach`.
- Therefore `/images/dumas-beach.webp` is the existing gallery image; it is not yet a separately configured hero image.

### Main attraction cards
The current data in `src/data/destinations.js` lists these English attraction labels. `src/components/dumas-cards.js` builds the primary image path from the destination slug and a normalized attraction label using the `att` category.

| Existing attraction label | Current generated image path |
|---|---|
| Black-sand shoreline | `/images/dumas-beach-att-black-sand-shoreline.webp` |
| Sunset views | `/images/dumas-beach-att-sunset-views.webp` |
| A walk along the shore | `/images/dumas-beach-att-a-walk-along-the-shore.webp` |
| Dumas village and local snacks | `/images/dumas-beach-att-dumas-village-and-local-snacks.webp` |
| Suvali Beach (nearby coastal stop) | `/images/dumas-beach-att-suvali-beach-nearby-coastal-stop.webp` |

Legacy fallback images in `src/components/dumas-config.js`:
- Black-sand shoreline → `/images/dumas-att-shoreline.webp` (prefix match: `Black-sand`)
- Other four labels do not currently match a legacy card key by prefix, so no legacy card fallback is selected for them.

### Nearby card image sources
`src/components/dumas-cards.js` builds nearby-card paths as:
`/images/dumas-beach-near-<normalized-nearby-name>.webp`
and falls back to the exact-name entries in `NEARBY_PHOTOS` from `src/components/dumas-config.js`.

The currently defined shared nearby-photo keys relevant to the Dumas/South Gujarat area include:
- Dumas Beach → `/images/dumas-beach.webp`
- Navsari Town → `/images/navsari-city.webp`
- Surat City Heritage → `/images/dumas-near-castle.webp`
- Sneh Rashmi Botanical Garden → `/images/dumas-near-sneh.webp`
- Suvali Beach → `/images/dumas-near-suvali.webp`
- Hazira Port & Beach → `/images/dumas-near-hazira.webp`
- Ubharat Beach → `/images/dumas-near-ubharat.webp`
- Science Centre Surat → `/images/dumas-near-science.webp`
- Chintamani Jain Temple → `/images/dumas-near-chintamani.webp`
- Sarthana Nature Park → `/images/dumas-near-sarthana.webp`
- Bardoli Town → `/images/dumas-near-bardoli.webp`

The actual Dumas nearby list must be reconciled against the destination detail/override data before finalizing the folder manifest. Do not assume every shared nearby key is used on Dumas.

## Proposed Dumas folder mapping (pending full reference reconciliation)

```
public/images/destinations/dumas-beach/
  hero/
  main-attractions/
  nearby-attractions/
  gallery/
```

Candidate mapping for the current main attraction image keys:
- `dumas-beach-att-black-sand-shoreline.webp` → `main-attractions/black-sand-shoreline.webp`
- `dumas-beach-att-sunset-views.webp` → `main-attractions/sunset-views.webp`
- `dumas-beach-att-a-walk-along-the-shore.webp` → `main-attractions/walk-along-the-shore.webp`
- `dumas-beach-att-dumas-village-and-local-snacks.webp` → `main-attractions/dumas-village-local-snacks.webp`
- `dumas-beach-att-suvali-beach-nearby-coastal-stop.webp` → `main-attractions/suvali-beach.webp`

These are mappings of existing code-generated keys, not confirmation that all five files currently exist. Verify repository file existence before moving anything. Suvali may be more correctly classified as a nearby attraction; confirm the page content semantics before final placement.

## Next required audit steps
1. Read the complete Dumas nearby list and any slug-specific overrides.
2. Enumerate every Dumas image reference, including CSS/background and fallback references.
3. Check the exact files currently present under `public/images/`.
4. Produce the final Dumas manifest with source path, destination path, use, and reference count.
5. Only then update code paths and move/copy files in one reversible change.
6. Run image-reference checks, Dumas English/Gujarati route checks, and a production build.

## Explicit exclusions
- Do not modify the 30 City Explorer pages or `public/images/cities/`.
- Do not bulk-move the other 60 destinations until the Dumas pilot is validated.
