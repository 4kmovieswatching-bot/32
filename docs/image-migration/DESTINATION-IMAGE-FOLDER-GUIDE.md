# Destination image folders — upload guide

This folder convention is for the **61 Destination pages only**. City Explorer and `public/images/cities/` are outside this migration.

## Where to upload photos

For each destination, use:

- `public/images/destinations/<destination-slug>/hero/` — destination banner/hero photo.
- `public/images/destinations/<destination-slug>/gallery/` — gallery photos.
- `public/images/destinations/<destination-slug>/main-attractions/` — main attraction card photos.
- `public/images/destinations/<destination-slug>/nearby-attractions/` — nearby attraction card photos.

The folders are created for all 61 destination slugs. Dumas Beach already has its migrated image folders and explicit mappings.

## Automatic card-image naming

Main and nearby attraction cards now look first in their destination folders:

```text
main-attractions/<attraction-name-as-lowercase-hyphenated-slug>.webp
nearby-attractions/<nearby-place-name-as-lowercase-hyphenated-slug>.webp
```

The filename is based on the English attraction/place name in `src/data/rich.js`: lowercase, spaces/punctuation become hyphens, ampersand becomes `and`, and bracketed distance notes are removed. Use `.webp`.

Examples:

- Dumas Beach main card “Black-sand shoreline” → `dumas-beach/main-attractions/black-sand-shoreline.webp` (already present).
- Saputara main card “Saputara Lake” → `saputara/main-attractions/saputara-lake.webp`.
- Surat City nearby card “Dumas Beach (~18 km, indicative)” → `surat-city/nearby-attractions/dumas-beach.webp`.

If a new folder image is not present or fails to load, the existing legacy image mapping is retained as a fallback. A card can still display without a photo if neither file exists.

## Hero and gallery photos

Hero and gallery assets are still explicitly registered in `src/lib/images.js` (`IMG` and `GALLERY`). Uploading a file into `hero/` or `gallery/` alone does not automatically register it yet. Once those photos are supplied, update the matching `IMG` / `GALLERY` entries as part of that destination's image pass.

## Destination slugs (61)

- `statue-of-unity`
- `somnath`
- `gir-national-park`
- `rann-of-kutch`
- `dwarka`
- `saputara`
- `dumas-beach`
- `mandvi-beach`
- `vijay-vilas-palace`
- `lakhpat-fort`
- `koteshwar-temple`
- `mata-no-madh`
- `zarwani-waterfall`
- `shoolpaneshwar-sanctuary`
- `surat-city`
- `gira-waterfall`
- `dang-region`
- `wilson-hills`
- `tithal-beach`
- `ukai-dam`
- `kabirvad`
- `vansda-national-park`
- `padam-dungri-eco-tourism`
- `girmal-waterfall`
- `waghai-botanical-garden`
- `diu`
- `ahmedabad`
- `rani-ki-vav`
- `modhera-sun-temple`
- `champaner-pavagadh`
- `vadodara`
- `dholavira`
- `junagadh-girnar`
- `palitana`
- `purna-wildlife-sanctuary`
- `mahal-eco-campsite`
- `unai-hot-springs`
- `songadh-fort`
- `lothal`
- `narayan-sarovar`
- `madhavpur-ghed`
- `chorwad-beach`
- `parnera-hill`
- `prabhas-patan-museum`
- `watson-museum`
- `little-rann-wild-ass-sanctuary`
- `sarangpur-swaminarayan-mandir`
- `dakor-ranchhodraiji-temple`
- `balaram-ambaji-wildlife-sanctuary`
- `polo-forest`
- `ambardi-safari-park`
- `marine-national-park`
- `bet-dwarka`
- `nageshwar-jyotirlinga`
- `rukmini-temple`
- `kirti-mandir`
- `adalaj-ni-vav`
- `amul-dairy-museum`
- `ratanmahal-sloth-bear-sanctuary`
- `shamlaji-temple`
- `morbi-heritage`
