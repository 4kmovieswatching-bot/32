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


## Dumas pilot — test results and verified fallback mapping (2026-12-30)

> This section supersedes the earlier "proposed mapping" and "validation still required" status notes above. Those sections are retained as the historical pre-migration baseline.

### Production build on the first pilot commit
- Draft PR #27 was opened only to trigger CI and Vercel preview; it is not merged.
- GitHub Actions run 52700005470 completed successfully: `npm ci` passed (107 packages; 0 reported vulnerabilities), and `npm run build` passed with Next.js 16.5.1.
- The build generated 311 static pages, including `/destinations/dumas-beach` and `/gu/destinations/dumas-beach`.
- The first preview deployment was Ready at `https://32-git-feature-destination-image-folders-oo-0a3e.vercel.app`.
- This build result applies to commit `3fb0497c7a50351a6b849ee6b2f7c91e2877fd17`. A later verified-fallback mapping commit was added after that build, so CI must run again before the latest code is called build-verified.

### Visual inspection of existing Dumas images
- Gallery thumbnail `dumas-beach-sm.webp`: sunset shoreline image with a Dumas Beach sign.
- `dumas-att-ganesh-temple.webp`: Dariya Ganesh Temple; retained at the root because it is not one of the current five Dumas attraction labels.
- `dumas-att-seafront.webp`: visually confirmed seafront promenade; moved to `destinations/dumas-beach/main-attractions/seafront-promenade.webp`.
- `dumas-att-snack-stalls.webp`: visually confirmed Dumas food-court/snack stalls; moved to `destinations/dumas-beach/main-attractions/local-snack-stalls.webp`.
- Shared `dumas-near-suvali.webp`: visually confirmed Suvali Beach; retained at its shared root path and used as the Suvali attraction fallback.

### Fallback mapping correction
The previous legacy keys did not match the actual five Dumas attraction labels. `src/components/dumas-config.js` now maps the current English labels exactly:
- Black-sand shoreline → dedicated Dumas main-attraction shoreline image.
- Sunset views → existing Dumas gallery/hero sunset image until a dedicated sunset upload is supplied.
- A walk along the shore → dedicated seafront-promenade image.
- Dumas village and local snacks → dedicated local-snack-stalls image.
- Suvali Beach → shared Suvali photo; shared asset was not moved.

The generated primary URLs remain first choice. These paths are fallbacks if a generated primary file is not present. The dedicated new primary image files for each attraction are still part of the later upload checklist.

### Current validation boundary
- Latest code commit: `47b3651fc273f511a0ff7f8db670917944e56c5a`; manifest documentation update follows it.
- The first pilot commit's production build passed, but the latest fallback-mapping changes require a fresh CI build.
- Vercel preview of the first pilot commit reached Ready. Browser rendering of the Dumas English/Gujarati pages and images has not yet been independently confirmed in this session.
- The full-size gallery asset remains a PNG-signature file with a `.webp` extension; do not claim the format issue is resolved. The small thumbnail and moved attraction photos are genuine WebP files.
- No merge to `main`; City Explorer remains excluded.


### Latest Dumas pilot verification update
- The verified fallback mapping and image-folder moves are included in commit `47b3651fc273f511a0ff7f8db670917944e56c5a`.
- GitHub Actions run [52700333707](https://github.com/4kmovieswatching-bot/32/actions/runs/52700333707) passed on branch commit `4f1e7376e10b60a6123ba080f76dbd9f3b9b3b58`. That commit includes the Dumas code and only adds audit documentation after the code change; the successful build therefore validates the current Dumas code.
- The manifest was then updated to record the passing build. That final manifest-only documentation commit does not change application code.
- Vercel reports the feature-branch preview deployment Ready. The preview URL is `https://32-git-feature-destination-image-folders-oo-0a3e.vercel.app`.
- The preview page itself has not been visually inspected through an interactive browser in this session. Therefore hero/gallery image decoding and on-page card rendering remain pending manual browser confirmation.


### Final file-format correction
- The full-size Dumas gallery/hero image was verified to contain PNG bytes despite the former `.webp` extension.
- The asset was not recompressed or altered. Its exact Git blob was retained and renamed to `public/images/destinations/dumas-beach/gallery/dumas-beach.png`.
- Updated `src/lib/images.js` and `src/components/dumas-config.js` to use the `.png` path. The small thumbnail remains a genuine WebP.
- The latest code change now requires its own production build; earlier successful build runs predate this extension correction.
- Browser rendering is still not independently verified in this session. Preview URL remains the feature-branch deployment; verify hero/gallery and attraction images before treating the pilot as fully browser-tested.

### Latest reconciliation — 2026-12-30
- Latest branch head before this documentation reconciliation was `447b0dba3084f089310a3876bdd9328009411437`.
- GitHub Actions run [52700512758](https://github.com/4kmovieswatching-bot/32/actions/runs/52700512758) completed successfully on that latest branch commit. Its `Install and production build` job and all steps completed with conclusion `success`.
- The latest Dumas application code, including the corrected `.png` path in `src/lib/images.js` and `src/components/dumas-config.js`, is therefore production-build validated.
- The image manifest has been reconciled to remove stale contradictory statuses and paths. It now records the full-size PNG target as `gallery/dumas-beach.png`, records the latest passing workflow, and separates missing optional primary attraction photos from their working fallback mappings.
- Dumas has eight nearby entries configured in `src/data/rich.js` and `richOf(d)` passes them to `DumasNearby`. The nearby cards use generated destination-specific image URLs with shared `NEARBY_PHOTOS` fallbacks and Google Maps search links. Distances shown in labels are marked indicative; they should not be treated as verified driving distances.
- The five generated main-attraction primary WebP files are not uploaded yet. Current fallback mappings exist for all five labels, so the page has fallback images available; dedicated primary uploads remain an image-content enhancement, not a blocker to the production build.
- The full-size gallery/hero PNG is now referenced with a matching `.png` extension. Its original bytes were preserved. The small thumbnail and the three migrated attraction assets are WebP.
- Vercel Preview was previously reported Ready at [the Dumas preview](https://32-git-feature-destination-image-folders-oo-0a3e.vercel.app/destinations/dumas-beach). An interactive browser session was not available to independently confirm visual rendering or network image responses. Manual visual confirmation of English and Gujarati pages remains outstanding.
- No merge to `main`; no City Explorer files changed.



### Final branch-head verification update (2026-12-30)
- Latest application-code commit: `5ed74e79bbff38256eff5ab20465feaa5a8f9177`. The latest successful CI run, [52701844466](https://github.com/4kmovieswatching-bot/32/actions/runs/52701844466), ran on commit `ce40a404d9a84f845c25128f69c57f02eda9b582` and passed the `Install and production build` job, including dependency installation and `npm run build`.
- Commits after `ce40a404...` in this branch update only the audit and manifest documentation; application code is unchanged. No new workflow run was associated with the most recent documentation-only commits at the time of this check.
- The Vercel status on commit `ce40a404...` was success. The subsequent documentation-only commits triggered a fresh preview; Vercel's latest PR comment at 2026-12-30 07:21:08 UTC reported that deployment Ready.
- Branch comparison against `main`: 24 commits ahead, 0 behind; 11 changed files. The changed-file list is limited to the Dumas pilot's image assets, Dumas image configuration, and migration audit/manifest documentation. No City Explorer files are included.
- PR #27 remains open and Draft. Its description explicitly says it is a validation-only PR and must not be merged. No merge has been performed.
- Interactive visual inspection of the English and Gujarati preview pages could not be completed in this session: the preview URLs were not accessible through the available page-inspection route. Therefore browser rendering and live image HTTP responses remain the only technical validation items not independently confirmed here.
- Five optional generated primary attraction photos remain for the user's later upload; current fallback mappings exist for all five and the production build passes without them.


### Final post-merge audit — 2026-12-30

- Dumas Beach migration PR #27 was merged into `main` successfully. Merge commit: `0a86cf38c4a8d65b50abc5b041035d2cbc305fc4`.
- The final pre-merge application-code commit `7ac158237b86a3bf0925d279ffcca95613980118` passed GitHub Actions run [52703215151](https://github.com/4kmovieswatching-bot/32/actions/runs/52703215151). The `Install and production build` job completed successfully, including dependency installation and the production build.
- The merged commit's Vercel status check is successful.
- The manifest now records the actual merge state and latest verified build details. Historical notes above are retained as audit history; this section supersedes their earlier statements that the PR was unmerged.
- Per the user's instruction, interactive browser visual testing of the English and Gujarati Dumas pages is intentionally left outstanding. Image URL HTTP checks are also not represented as passed.
- Five optional dedicated attraction-primary images remain unuploaded. Existing fallback mappings are present for the current attraction cards, so these are content enhancements and not production-build blockers.
- The Dariya Ganesh Temple image and shared nearby images remain at their existing root paths intentionally; they have not been deleted or moved as part of this pilot.
- Scope remained limited to the Dumas Beach migration; City Explorer was not included.
