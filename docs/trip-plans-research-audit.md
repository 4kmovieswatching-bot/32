# Gujarat Travel Assistant — Trip Plans Research Audit

Research date: 31 December 2026
Scope: Trip Plans only; existing 61 destination records, 19 detailed itineraries and 35 route cards.

## Purpose

Improve the usefulness and reliability of Trip Plans before expanding features. This is a research and implementation plan, not a claim that every route has already been field-verified.

## Current data-model observations

- `src/data/trip-plans.js` deliberately avoids hard-coded travel times and distances; Maps provides live estimates. Keep this safeguard.
- Detailed itineraries have day-level stop arrays, but many days contain only one stop. This is valid for slow travel, temples, wildlife and remote areas, but the UI should explain the intended pace and avoid implying that every day is full.
- `src/data/plan-cards.js` contains 35 regional route cards. Cards without a `detail` itinerary are suggestions, not full day-by-day plans. Label this distinction clearly in the UI.
- Existing notes already flag important constraints for Gir, Statue of Unity, Little Rann, Marine National Park, forest areas and Diu. Keep operational notices close to the affected day and re-check them against current official sources before publishing.
- The route assignment mechanism is validation-oriented. Do not infer a final day/stop order solely from region; require a reviewed assignment.

## Official-source research findings

1. Gujarat Tourism's Trip Planner describes a Plan → Save → Share flow. This supports making the user's saved trip a first-class workflow:
   https://gujarattourism.com/tripplanner/

2. Gujarat Tourism publishes an Ahmedabad–Patan–Modhera one-day suggested tour. The existing two-day North Gujarat itinerary can remain as a relaxed option; consider a separate one-day variant rather than forcing every traveller into one duration:
   https://gujarattourism.com/tours/suggested-tours/ahmedabad-one-day-tours---3.html
   https://gujarattourism.com/content/dam/gujrattourism/images/travel-itinerary/ONE_DAY_TOUR_PATAN_MODHERA.pdf

3. Gujarat Tourism's Ahmedabad–Saurashtra suggested tour connects Dwarka, Nageshwar, Bet Dwarka, Rukmini Temple, Porbandar and Somnath. Compare our Saurashtra cards and day groupings against this official route, while treating the published tour as a suggested itinerary rather than a guaranteed current timetable:
   https://gujarattourism.com/tours/suggested-tours/ahmedabad-saurashtra-ahmedabad.html

4. Gir National Park's Gujarat Tourism page states the seasonal safari closure (16 June–15 October) and directs visitors to the official online booking portal. Keep this as a date-sensitive warning and link to the official booking source:
   https://gujarattourism.com/saurashtra/gir-somnath/gir-national-park.html

5. Gujarat Tourism's Saputara information links the hill station with nearby nature experiences such as Gira Falls, Vansda National Park and Purna Sanctuary. This supports distinct short and extended Dang/Saputara circuits, but does not by itself prove road suitability or same-day feasibility:
   https://gujarattourism.com/south-zone/dang/saputara.html
   https://gujarattourism.com/south-zone/dang/saputara-lake.html

6. Gujarat Tourism's weekend-getaway and suggested-tour pages provide useful regional groupings. Use them as planning references, not as substitutes for current road, permit, opening-hour or weather checks:
   https://gujarattourism.com/weekend-get-aways.html
   https://gujarattourism.com/tours/suggested-tours.html

7. Gujarat Tourism's current Gira Waterfalls page explicitly describes the falls as seasonal and best around/after the rains; it does not support the old generic claim that it is open all days. The itinerary note has been corrected to tell travellers to confirm current water flow, access and road conditions:
   https://gujarattourism.com/south-zone/dang/gira-waterfalls.html

8. Gujarat Tourism's Dholavira brochure says the site is about 250 km from Bhuj and notes that an on-site guesthouse can make the visit more leisurely. Its Narayan Sarovar page places the lake about 153 km west of Bhuj. Treat the combined Dholavira–Narayan Sarovar itinerary as a remote, extended route: travellers should check the actual map transfer and overnight bases rather than assume a short same-day hop:
   https://www.gujarattourism.com/content/dam/gujrattourism/images/ebroucher/DHOLAVIRA.pdf
   https://gujarattourism.com/tripplanner/details/1727

9. Gujarat Tourism's Marine National Park page says visitors need permission to enter islands and that some islands are accessible only at low tide, with schedules shifting daily. The existing day-level warning is appropriate; make it prominent and do not present an island visit as guaranteed:
   https://gujarattourism.com/saurashtra/jamnagar/marine-national-park.html

10. The official Gir booking portal is the source of current permit, guide and vehicle charges. It states that permit fees exclude guide and safari-vehicle charges, requires original photo ID, and notes that Devalia closes every Wednesday. Since charges and booking conditions can change, the itinerary now directs travellers to check the live official portal rather than relying on fixed prices embedded in the plan:
   https://girlion.gujarat.gov.in/GirJungleTrailBooking.aspx
   https://girlion.gujarat.gov.in/TermsConditions.aspx

11. Gujarat Tourism says Girmal Waterfall is at its best during the monsoon, while Mahal Eco Campsite is best visited October–March and is located inside Purna Wildlife Sanctuary. These are different seasonal experiences; the Dang itinerary now calls out the seasonal contrast and asks visitors to verify forest access and accommodation:
   https://gujarattourism.com/south-zone/dang/gimal-waterfalls.html
   https://gujarattourism.com/south-zone/dang/mahal-eco-campsite.html
   https://gujarattourism.com/south-zone/dang/purna-wildlife-sanctuary.html

12. Gujarat Tourism lists the Little Rann sanctuary visitor season as 16 October–15 June and identifies November–February as a strong birdwatching period. The itinerary now surfaces the season as well as the need to confirm permits, entry gate and authorised guide:
   https://gujarattourism.com/saurashtra/surendranagar/wild-ass-sanctuary-in-little-rann-of-kutch.html

13. Gujarat Tourism's Koteshwar information says public transport beyond Narayan Sarovar is limited and that a private vehicle is needed for Lakhpat and the sanctuary area. The western Kutch itinerary now warns visitors to check transport and the live route before departure:
   https://gujarattourism.com/tripplanner/details/344

14. Gujarat Tourism's current Lothal page gives the Archaeological Museum hours as 10:00–17:00 and says it is closed every Friday. The Ahmedabad–Lothal itinerary now surfaces this specific weekly closure and asks visitors to reconfirm before departure:
   https://gujarattourism.com/central-zone/ahmedabad/lothal.html

15. Gujarat Tourism lists Palitana's Shatrunjaya temple area as 06:30–18:00 and November–February as the best period. The itinerary now includes these as published guidance while still asking visitors to verify current climb rules:
   https://gujarattourism.com/saurashtra/bhavnagar/palitana-and-shatrunjaya-hill.html

16. Gujarat Tourism's Marine National Park page requires permission to enter islands, recommends requesting a guide, and says Narada/Poshitra access shifts with low tide. The itinerary warning now makes the permission and variable tide schedule explicit:
   https://gujarattourism.com/saurashtra/jamnagar/marine-national-park.html

17. Gujarat Tourism's Vansda page describes pre-monsoon to winter as a good field season and recommends two days in the field; it also notes limited local facilities and that a private vehicle is easier for exploring. The itinerary now flags seasonality and asks visitors to confirm access/guide arrangements:
   https://gujarattourism.com/tripplanner/details/1733
   https://gujarattourism.com/tripplanner/details/131

18. Gujarat Tourism's Balaram-Ambaji page says organised ecotourism is not in existence. The itinerary now explicitly warns visitors not to assume organised trekking, guides or forest access:
   https://gujarattourism.com/north-zone/banaskantha/balaram-ambaji-wildlife-sanctuary.html

19. Gujarat Tourism's Statue of Unity page confirms Tuesday–Sunday 08:00–18:00 opening and Monday maintenance closure; online tickets are managed through the official Statue of Unity ticket portal. Existing itinerary hours/closure note should be retained, with ticket details checked live:
   https://gujarattourism.com/central-zone/narmada/statue-of-unity.html

## Recommended improvements (priority order)

### P0 — Accuracy and route clarity
- Visually distinguish “Detailed itinerary” from “Suggested regional route”.
- Add a short pace label (relaxed / balanced / packed) only after reviewing stop count, travel burden and activity type.
- Show starting point, ending point and overnight base where known; otherwise show “Choose your start” / “Stay details to confirm”.
- Keep travel distance and duration live through Maps. Do not hard-code unverified estimates.
- Surface closure, permit, tide, forest-access and booking warnings beside the affected stop/day, with an official source link and “verify before travel” wording.
- Clearly identify Diu as an optional Union Territory extension outside Gujarat.

### P1 — Better itinerary design
- Provide duration variants where evidence supports them (e.g. Ahmedabad–Patan–Modhera one-day suggested option alongside a slower two-day option).
- Review long multi-region cards for excessive geographic spread; split into core route + optional extension when appropriate.
- Avoid scheduling two time-sensitive or permit-dependent attractions on the same day without verified operating windows.
- Add meal/rest buffers as editable suggestions, not fixed promises.
- Provide a “why this order?” explanation for each detailed route.

### P2 — Useful planning tools
- Filters for trip duration, region and interest (heritage, nature, wildlife, spiritual, coast, family).
- Starting-city selection that recalculates the Maps route link.
- Editable day plan: add/remove/reorder stops, then save to My Trip.
- Budget categories (transport, stay, food, entry/permits) with user-entered values; mark unknown official prices as “confirm at counter”.
- Shareable itinerary summary and a day-by-day map.

## Route review queue

| Route / cluster | Research action |
|---|---|
| Ahmedabad–Patan–Modhera | Offer one-day and relaxed two-day variants; verify current monument hours and weekly closures. |
| Dwarka–Nageshwar–Bet Dwarka–Rukmini–Porbandar–Somnath | Compare sequence and overnight bases with Gujarat Tourism's suggested Saurashtra tour; verify ferry/temple timings before any fixed schedule. |
| Gir–Somnath–Junagadh | Keep Gir season/booking warning; separate safari day from long intercity transfers unless route feasibility is verified. |
| Saputara–Waghai–Gira–Dang | Split hill-station weekend and wider Dang nature circuit; check seasonal waterfall and forest access. |
| Kutch–Dholavira–Narayan Sarovar | Verify road conditions, permit requirements, seasonal access and realistic overnight bases before adding fixed day timings. |
| Marine National Park / island visits | Keep tide, permit and authorised-visit availability warnings; never promise an island trip without current confirmation. |
| Little Rann | Keep seasonal access and safari/permit confirmation prominent. |

## Acceptance checklist before changing itinerary data

- Every stop slug exists in the 61-destination registry.
- English and Gujarati titles, notes and warnings are equivalent in meaning.
- Each day has a sensible geographic sequence checked against a map.
- No fixed travel time, distance, fare or entry fee is added without a reliable current source.
- Seasonal closures and permit-dependent experiences are called out.
- Overnight bases and start/end points are clear, or explicitly marked unknown.
- Maps links, Add to My Trip, Save and Share work on desktop and mobile.
- One-day/weekend/extended variants are separate plans when the pace genuinely differs.

## Research limitation

This desk audit uses official Gujarat Tourism web pages and published suggested-tour documents. It does not constitute live traffic analysis, field verification, confirmation of current operator availability, or confirmation of every attraction's current opening hours. Re-check time-sensitive facts immediately before a trip and before publishing them as fixed facts.
