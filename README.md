# Gujarat Travel Assistant (Next.js)

Bilingual travel website for Gujarat (English default, Gujarati available).
This is the Next.js version of the published single-file site. Design, text and features are the same;
the difference is that every page now has its own real URL (good for Google and for sharing links).

## Run it

You need Node.js 20.9 or newer (required by Next.js 16).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (needs internet once: Google Fonts are downloaded at build time)
npm start          # run the production build
```

Deploy: push the folder to GitHub and import it in Vercel (free plan is enough), or run `npm run build && npm start` on any Node host.
There is **no backend, database or login**.

## Security

The current site has no login, user accounts, backend database, or authenticated API. My Trip data is stored locally in the visitor's browser and is not an authentication credential. See [SECURITY.md](./SECURITY.md) for the current security model, credential-handling rules, and requirements before adding login, admin features, or private APIs.

## Pages

| URL | What it is |
|---|---|
| `/` | Home: hero + search (destination, date, travellers), category tiles, trust strip, popular destinations, tools |
| `/destinations`, `/destinations/[slug]` | All destinations, and one detail page each (61 destination records) |
| `/category/[id]` | Beaches, heritage, wildlife, spiritual, weekend trips |
| `/trip-plans` | Trip Plans page: link to the city guides and suggested multi-stop routes (`/trip-plans/[slug]` pages appear only when plans exist in `src/data/trip-plans.js`) |
| `/cities` | Explore by City: list of ready City Explorer pages |
| `/surat`, `/ahmedabad`, `/vadodara` | City Explorer pages: day-wise itinerary, food and markets, budget estimator, official sources. Shared code is in `src/components/city/`; one data file per city (`src/data/suratData.js`, `src/data/ahmedabadData.js`, `src/data/vadodaraData.js`) |
| `/rajkot` | Rajkot Explorer (early version, most fields pending): shows Verification Pending wherever an official page has no value; last checked 2026-12-21 |
| `/jamnagar` | Jamnagar Explorer (early version): Lakhota Museum from jamnagar.nic.in, other stops mostly Verification Pending; last checked 2026-12-22 |
| `/bhavnagar` | Bhavnagar Explorer (early version): most fields Verification Pending; has a Day 4 section for Palitana; last checked 2026-12-22 |
| `/gandhinagar` | Gandhinagar Explorer (early version): hours/fees verified from Gujarat Tourism, Incredible India and the BAPS operator site (not government) for 6 places; rest Verification Pending; last checked 2026-12-22 |
| `/somnath` | Somnath Explorer (early version): temple hours and rules from the Shree Somnath Trust FAQ, museum hours from Gujarat Tourism / Incredible India; rest Verification Pending; last checked 2026-12-22 |
| `/junagadh` | Junagadh Explorer (early version): Uparkot hours/contents from Gujarat Tourism, ropeway hours from the operator site (not government); rest Verification Pending; last checked 2026-12-23 |
| `/anand` | Anand Explorer (early version): Amul dairy museum/factory walk from Gujarat Tourism, Karamsad from Anand District site; hours and fees Verification Pending; last checked 2026-12-23 |
| `/dwarka` | Dwarka Explorer (early version): temple and Nageshwar timings from Incredible India, Sudarshan Setu facts from PM India; rest Verification Pending; last checked 2026-12-23 |
| `/morbi` | Morbi Explorer (early version): Green Chowk, Nehru Gate, Suspension Bridge notice, Jadeshwar and Matel from the Morbi District site; rest Verification Pending; last checked 2026-12-23 |
| `/navsari` | Navsari Explorer (early version): J.N. Tata Birthplace hours and free entry from Tata Central Archives, Dandi memorial and Vansda from Gujarat Tourism; rest Verification Pending; last checked 2026-12-23 |
| `/nadiad` | Nadiad Explorer (early version): Santram Mandir and Kheda district places from the Kheda District site; rest Verification Pending; last checked 2026-12-23 |
| `/bhuj` | Bhuj Explorer (early version): palace hours, Smritivan and Science Centre hours and fees, Kutch Museum closed days from Gujarat Tourism / Incredible India; rest Verification Pending; last checked 2026-12-23 |
| `/bharuch` | Bharuch Explorer: fort contents, Narmada Park and Kabirvad from district portal / Gujarat Tourism, BAPS darshan from BAPS site (operator); rest Verification Pending; last checked 2026-12-24 |
| `/godhra` | Godhra Explorer: Champaner (ASI timings and foreign fees; Indian fee not stated), Pavagadh (Gujarat Tourism), Kadana Dam, Ratanmahal; city stops Verification Pending; last checked 2026-12-24 |
| `/palanpur` | Palanpur Explorer: Kirti Stambh, Jessore (6 AM-6 PM), Ambaji, Gabbar, Dantiwada from district portal / Gujarat Tourism; rest Verification Pending; last checked 2026-12-24 |
| `/mahesana` | Mahesana Explorer: Bahucharaji, Taranga, Vadnagar museum hours, Dharoi, Modhera (distance sources differ) from district portal / Gujarat Tourism / Incredible India; rest Verification Pending; last checked 2026-12-25 |
| `/patan` | Patan Explorer: Rani ki Vav (UNESCO, 3D show Rs 30 per Gujarat Tourism), Patola museum 10-6, Sidhpur 24 km, Modhera 25 km; rest Verification Pending; last checked 2026-12-25 |
| `/surendranagar` | Surendranagar Explorer: Hawa Mahal 7 km, Trimandir 17.1 km, Chotila 72.2 km (district portal), Tarnetar fair and Little Rann season (Gujarat Tourism); most Wadhwan and temple stops not on official pages, shown as Verification Pending; last checked 2026-12-25 |
| `/gandhidham` | Gandhidham Explorer (early version): Gandhi Samadhi, Purneshwar and Bhadreshwar from the Kutch District site; rest Verification Pending; last checked 2026-12-23 |
| `/my-trip` | Combine destination picks and saved City Explorer stops, set date and travellers, open a Google Maps route, copy / WhatsApp share |
| `/budget-calculator` | Budget calculator (formulas from the business report) |
| `/food-finder`, `/travel-facilities`, `/travel-safety` | Live Google Maps searches, emergency numbers, safety tips |
| `/blog`, `/about`, `/contact`, `/ai-assistant` | Blog has travel guides; About provides project information; Contact form is enabled only when `NEXT_PUBLIC_CONTACT_EMAIL` is configured; AI Assistant is a disabled placeholder until its backend is connected |
| `/kalol` | Kalol Explorer (early version): many fields Verification Pending; last checked 2026-12-26 |
| `/gondal` | Gondal Explorer (early version): many fields Verification Pending; last checked 2026-12-26 |
| `/botad` | Botad Explorer (early version): many fields Verification Pending; last checked 2026-12-26 |
| `/amreli` | Amreli Explorer (early version): many fields Verification Pending; last checked 2026-12-26 |

"My trip" and the search date/travellers are saved in the visitor’s browser (localStorage). Language is encoded in the URL: English is the default for non-`/gu` paths, while Gujarati pages use `/gu/...`.

## Where to change things

| To change | Edit |
|---|---|
| Destination facts, sources, "last verified" dates | `src/data/destinations.js` and `src/data/rich.js` |
| Trip plans | `src/data/trip-plans.js` |
| A new city guide | new `src/data/<city>Data.js` + `src/components/<City>Explorer.jsx` + `src/app/(en)/<city>/page.jsx` + `src/app/(gu)/gu/<city>/page.js`, then one entry in `src/components/cities.js` and one loader in `src/lib/cityRegistry.js` |
| Any interface text (Gujarati + English) | `src/data/ui.js` |
| Home tiles, popular cards, trust items | `src/data/home.js` |
| Food categories, facility types, emergency numbers | `src/data/food-facilities.js` |
| Destination hero/gallery photos | existing paths in `public/images/` and `src/lib/images.js` (`IMG`, `GALLERY`, focal points and thumbnails) |
| Destination main/nearby attraction photos | `public/images/destinations/<destination-slug>/main-attractions/` or `nearby-attractions/`; see `dumas-cards.js` and the image guide |
| City Explorer stop photos | `public/images/cities/<city-slug>/<stop-id>.webp`; see the City image guide |
| City cover photos | existing root-level files in `public/images/` |
| Colours, spacing, fonts | `src/app/globals.css` (colours are variables at the top) |
| Header / footer | `src/components/layout.js` |
| Destination page layout | `src/components/destination.js` |

## The verification system (important)

The site is designed not to present unverified facts as confirmed. Every fact carries a status badge:

- **official** – stated on a government / tourism-board / temple-trust / forest-department page
- **checked** – the same in several independent online sources
- **draft** – not yet checked against any source
- **estimate** – our suggestion, not a fact (for example visit duration)
- **pending** – nothing reliable found, or sources disagree

When you verify something: change its `status`, add the source to `sources`, and update `lastChecked` (YYYY-MM-DD).
Ticket prices, opening hours and safari timings are shown only where a primary source supports them; re-check changeable details on the official site before travel. Unverified prices and schedules remain marked pending.

## Still to do (not built)

- Destination galleries: not every destination has a photo yet; destinations without an owned photo use a neutral fallback (no photo is used just to fill a slot). The gallery supports multiple photos per destination, clickable thumbnails, a full-screen viewer, Escape to close, and left/right arrow navigation. Only photos actually present in `public/images/` are shown; remaining gallery slots say “Photo coming soon”. The Statue of Unity gallery currently has 11 entries in `GALLERY`; 10 are explicitly marked as illustrations (not photographs) in `src/lib/images.js`. Replace those with owned or licensed real photographs when available.
- Contact form: it appears only when `NEXT_PUBLIC_CONTACT_EMAIL` is configured; it opens the visitor’s email app and does not send mail through a server. WhatsApp and social links are displayed separately.
- The AI Assistant page is a disabled interface placeholder; it needs a secure backend/API integration before questions can be submitted. Reviews are not connected to a genuine review source and no fake ratings are shown.
- Have a Gujarati reader proofread all Gujarati text before you publish.


## Deployment configuration

Copy `.env.example` to `.env.local` for local configuration. Set:

- `NEXT_PUBLIC_SITE_URL`: your real production origin, for example `https://your-real-domain.com`. This enables the generated `/sitemap.xml` and the sitemap reference in `/robots.txt`. Do not leave a sample domain in production.
- `NEXT_PUBLIC_CONTACT_EMAIL` (optional): an inbox you control. When configured, the Contact page displays a form and opens the visitor’s email application with a prefilled message. It does not send mail through a server. Without this variable, the page explains that contact is not switched on; WhatsApp and social links remain separate.

The AI Assistant page is an integration-ready placeholder only. To enable it, implement a server-side API route, add provider credentials as server-only environment variables (never `NEXT_PUBLIC_*`), and add rate limiting and input validation. Reviews are not fabricated and remain unavailable without a genuine review source.

## Audit notes

- Older destination detail pages have bilingual rich content for overview, attractions, things to do, best time, road/rail/air access, visit duration, food, safety tips, fees/timings, FAQs, nearby places, verification notes and source links. Every listed main attraction has its own Google Maps search link.
- Changeable details such as access, permits, ticket prices, opening hours, boat services and safari schedules remain marked for day-of verification where an authoritative current source was not available.

- The project contains 61 destination records and 28 suggested circuits (`src/data/circuits.js`). Destination/category/plan references should be checked when editing the data.
- Image paths referenced by `src/lib/images.js` should match files in `public/images/`. Destination gallery entries should contain only relevant, non-duplicated photos for each place; do not fill missing slots with duplicated or unrelated images.
- Trip selections, dates, traveller count and origin are stored in the visitor's browser only. They are not synced between devices and can be cleared by the visitor's browser settings.
- Ticket prices, opening hours, safari timings and contact details are not invented. Keep unverified destination facts marked `pending` or `draft` until supported by a reliable source.

## Build verification

GitHub Actions CI runs `npm ci` and `npm run build` with Node.js 20 on pushes and pull requests to `main`. Check the [GitHub Actions workflow runs](https://github.com/4kmovieswatching-bot/32/actions/workflows/ci.yml) for the latest build result.

A successful CI build confirms installation and production compilation; it does **not** replace browser-level visual and interaction testing. Test all routes and interactions at 320, 375, 425, 768, 1024 and 1440 CSS pixels before release.


## Owner settings (not shown to visitors)
- `NEXT_PUBLIC_SITE_URL`: your real domain, for example `https://yourdomain.com`.
- `NEXT_PUBLIC_CONTACT_EMAIL`: an email address you control. Until it is set, the Contact page shows that contact is not switched on and displays no email.
- AI Assistant: it is a disabled placeholder. To activate it you need a secure server-side API route, provider credentials and rate limiting. Never put an API key in browser code.

## Putting the project on GitHub
Use git or GitHub Desktop instead of dragging folders into the GitHub web page (the web uploader can fail on large folders or on folder names like `[slug]`).

    git init
    git add .
    git commit -m "Gujarat Travel Assistant"
    git branch -M main
    git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
    git push -u origin main

`.gitignore` keeps `node_modules`, `.next` and `.env` files out of the repository.


## Image uploads

See [IMAGE-UPLOAD-MASTER-GUIDE.md](./IMAGE-UPLOAD-MASTER-GUIDE.md) for the safe upload paths and naming rules for all 61 Destination pages and 30 City Explorer pages. Keep Destination images and City stop images separate; do not delete or move existing files in `public/images/` without a coordinated code migration.
