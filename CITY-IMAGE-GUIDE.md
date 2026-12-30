# City Explorer Auto Image Mapping

City Explorer attraction images use a dedicated folder namespace. Destination image folders and filenames are not searched or used as City Explorer fallbacks.

## Upload location

For each city, upload an image to:

```text
public/images/cities/<city-slug>/<stop-id>.webp
```

Examples:

```text
public/images/cities/
├── ahmedabad/
│   ├── jama-masjid-amd.webp
│   ├── sidi-saiyyed-ni-jaali.webp
│   └── sabarmati-ashram.webp
├── surat/
│   ├── surat-fort.webp
│   ├── surat-clock-tower.webp
│   └── dutch-garden.webp
└── rajkot/
    ├── kaba-gandhi-no-delo.webp
    └── watson-museum.webp
```

## Filename rules

- The city folder must exactly match that city's `CITY_META.slug`.
- The image filename must exactly match the attraction's `stop.id`, including hyphens.
- Use the `.webp` extension.
- Keep the original image reasonably optimized; a width around 1200–1600 px is suitable for attraction cards.
- Do not put City Explorer images in the Destination image folders.

## Display and fallback order

1. City-local image: `/images/cities/<city-slug>/<stop-id>.webp`
2. Existing `stop.image` value (including existing external image URLs)
3. Existing MapPin icon fallback

A missing local file does not break the page; the browser's image error handler advances to the existing image and then to the icon. One shared `StopCard` implementation applies this behavior across the City Explorer routes; no per-city page edits are needed.

## Important

The code does not create or supply attraction photographs. The matching image files must be uploaded to the paths above before they can appear. Only the City Explorer component reads this `cities/` namespace; it does not search Destination image folders.
