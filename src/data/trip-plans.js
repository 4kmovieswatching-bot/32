// Trip plans. No clock times, distances or travel times on purpose (they are not verified):
// Google Maps shows live distance and time. The order of places is a suggestion, not an official itinerary.
import { destinations } from './destinations';
import { circuitRoute } from '../lib/format';

const D = (slug) => destinations.find((d) => d.slug === slug);

// One stop. text = place name; extra = details / confirm flag.
const stop = (slug, extra = {}) => {
  const d = D(slug);
  return { text: d.name, destination: slug, query: d.mapsQuery, ...extra };
};

// One day. items = slug or [slug, extra]. Route and default route link come from the places' map queries.
const day = (title, items, extra = {}) => {
  const stops = items.map((i) => (typeof i === 'string' ? stop(i) : stop(i[0], i[1])));
  const route = stops.map((s) => s.query);
  return { title, stops, route, routeUrl: circuitRoute(route), ...extra };
};

const NOT_OFFICIAL = {
  gu: 'સ્થળોનો ક્રમ ફક્ત સૂચન છે, સત્તાવાર પ્રવાસ કાર્યક્રમ નથી. અંતર અને મુસાફરીનો સમય Google Maps પર લાઇવ જુઓ.',
  en: 'The order of places is only a suggestion, not an official itinerary. See distance and travel time live on Google Maps.',
};

const BUDGET_PENDING = {
  gu: 'બાકીના ખર્ચ (મુસાફરી, રહેવાનું, જમવાનું, બીજી ટિકિટ) ચકાસેલા નથી: બાકી. બજેટ કેલ્ક્યુલેટરમાં તમારા પોતાના આંકડા નાખો.',
  en: 'All other costs (travel, stay, food, other tickets) are not verified: pending. Enter your own numbers in the Budget Calculator.',
};

const plans = [
  {
    slug: 'saputara-weekend',
    region: { gu: 'દક્ષિણ ગુજરાત', en: 'South Gujarat' },
    title: { gu: 'સાપુતારા વીકએન્ડ', en: 'Saputara weekend' },
    summary: {
      gu: 'સાપુતારા, ગીરા ધોધ અને પદમ ડુંગરી ઇકો ટુરિઝમ.',
      en: 'Saputara, Gira Waterfall and Padam Dungri Eco Tourism.',
    },
    days: 2,
    destinations: ['saputara', 'gira-waterfall', 'padam-dungri-eco-tourism'],
    schedule: [
      day({ gu: 'દિવસ 1 – સાપુતારા', en: 'Day 1 – Saputara' }, ['saputara']),
      day({ gu: 'દિવસ 2 – ગીરા ધોધ અને પદમ ડુંગરી', en: 'Day 2 – Gira Waterfall and Padam Dungri' }, ['gira-waterfall', 'padam-dungri-eco-tourism'], {
        notes: [{ gu: 'ગીરા ધોધનું સત્તાવાર પેજ બધા દિવસ ખુલ્લું લખે છે અને ફી દર્શાવતું નથી; સ્થળ પર ખાતરી કરો.', en: 'The official Gira Waterfall page says open all days and lists no fee; confirm on site.' }],
      }),
    ],
    budget: { items: [{ gu: 'સાપુતારા, ગીરા ધોધ અને પદમ ડુંગરીની ફી સત્તાવાર પેજ પર પ્રકાશિત નથી: બાકી.', en: 'Fees at Saputara, Gira Waterfall and Padam Dungri are not published on the official pages: pending.' }] },
    note: NOT_OFFICIAL,
  },
  {
    slug: 'statue-of-unity-champaner',
    region: { gu: 'મધ્ય ગુજરાત', en: 'Central Gujarat' },
    title: { gu: 'સ્ટેચ્યુ ઓફ યુનિટી અને ચાંપાનેર', en: 'Statue of Unity and Champaner' },
    summary: {
      gu: 'વડોદરા, ચાંપાનેર-પાવાગઢ અને સ્ટેચ્યુ ઓફ યુનિટી. સ્ટેચ્યુ ઓફ યુનિટી સોમવારે બંધ.',
      en: 'Vadodara, Champaner-Pavagadh and the Statue of Unity. The Statue of Unity is closed on Mondays.',
    },
    days: 2,
    destinations: ['vadodara', 'champaner-pavagadh', 'statue-of-unity'],
    schedule: [
      day({ gu: 'દિવસ 1 – વડોદરા અને ચાંપાનેર-પાવાગઢ', en: 'Day 1 – Vadodara and Champaner-Pavagadh' }, ['vadodara', 'champaner-pavagadh']),
      day({ gu: 'દિવસ 2 – સ્ટેચ્યુ ઓફ યુનિટી', en: 'Day 2 – Statue of Unity' }, ['statue-of-unity'], {
        notes: [{ gu: 'સ્ટેચ્યુ ઓફ યુનિટી સોમવારે બંધ રહે છે; સમય સવારે 8 થી સાંજે 6 (ગુજરાત ટુરિઝમ અને ઇન્ક્રેડિબલ ઇન્ડિયા). સોમવાર ટાળો.', en: 'The Statue of Unity is closed on Mondays and open 8 AM to 6 PM on other days (Gujarat Tourism and Incredible India). Avoid Mondays.' }],
      }),
    ],
    budget: { items: [{ gu: 'સ્ટેચ્યુ ઓફ યુનિટીના ટિકિટ દર સત્તાવાર સરકારી પેજ પર નથી: બાકી (soutickets.in ઓપરેટર સાઇટ છે, સરકારી નથી).', en: 'Statue of Unity ticket rates are not on an official government page: pending (soutickets.in is an operator site, not government).' }] },
    note: NOT_OFFICIAL,
  },
  {
    slug: 'north-gujarat-heritage',
    region: { gu: 'ઉત્તર ગુજરાત', en: 'North Gujarat' },
    title: { gu: 'ઉત્તર ગુજરાત: અડાલજ, રાણકી વાવ અને મોઢેરા', en: 'North Gujarat: Adalaj, Rani ki Vav and Modhera' },
    summary: {
      gu: 'અડાલજ વાવ, પાટણ (રાણકી વાવ) અને મોઢેરા સૂર્ય મંદિર.',
      en: 'Adalaj ni Vav, Patan (Rani ki Vav) and Modhera Sun Temple.',
    },
    days: 2,
    destinations: ['adalaj-ni-vav', 'rani-ki-vav', 'modhera-sun-temple'],
    schedule: [
      day({ gu: 'દિવસ 1 – અડાલજ વાવ', en: 'Day 1 – Adalaj ni Vav' }, [['adalaj-ni-vav', { details: [{ gu: 'ગુજરાત ટુરિઝમ પેજ મુજબ સમય સવારે 8 થી સાંજે 6; પ્રવેશ ફી લખેલી નથી.', en: 'Gujarat Tourism page gives 8 AM to 6 PM; no entry fee is stated.' }] }]]),
      day({ gu: 'દિવસ 2 – રાણકી વાવ અને મોઢેરા', en: 'Day 2 – Rani ki Vav and Modhera' }, ['rani-ki-vav', 'modhera-sun-temple']),
    ],
    budget: { items: [{ gu: 'રાણકી વાવ અને મોઢેરાની ફી આ પ્લાનમાં ચકાસેલી નથી: બાકી; દરેક સ્થળ પેજ જુઓ.', en: 'Fees for Rani ki Vav and Modhera are not verified in this plan: pending; see each place page.' }] },
    note: NOT_OFFICIAL,
  },
  {
    slug: 'saurashtra-somnath-gir-dwarka',
    region: { gu: 'સૌરાષ્ટ્ર', en: 'Saurashtra' },
    title: { gu: 'સૌરાષ્ટ્ર: દ્વારકા – સોમનાથ – ગીર – જૂનાગઢ', en: 'Saurashtra: Dwarka – Somnath – Gir – Junagadh' },
    summary: {
      gu: 'ગુજરાત ટુરિઝમના સૂચિત સૌરાષ્ટ્ર ટૂરનો ક્રમ. ગીર જંગલ સફારી 16 જૂનથી 15 ઓક્ટોબર બંધ; દેવળિયા સફારી પાર્ક દર બુધવારે બંધ.',
      en: 'Order of the Gujarat Tourism suggested Saurashtra tour. Gir jungle safari is closed 16 June–15 October; Devalia Safari Park is closed every Wednesday.',
    },
    days: 4,
    destinations: ['dwarka', 'somnath', 'gir-national-park', 'junagadh-girnar'],
    schedule: [
      day({ gu: 'દિવસ 1 – દ્વારકા', en: 'Day 1 – Dwarka' }, ['dwarka']),
      day({ gu: 'દિવસ 2 – સોમનાથ', en: 'Day 2 – Somnath' }, ['somnath']),
      day({ gu: 'દિવસ 3 – ગીર નેશનલ પાર્ક', en: 'Day 3 – Gir National Park' }, [['gir-national-park', {
        details: [
          { gu: 'ગીર જંગલ ટ્રેઇલ પરમિટ ફક્ત ઑનલાઇન girlion.gujarat.gov.in પર: ભારતીય ₹800 (સોમ–શુક્ર) / ₹1,000 (શનિ, રવિ, તહેવાર) વાહન દીઠ, 6 વ્યક્તિ સુધી. ગાઇડ: નેચરાલિસ્ટ ₹700, G1 ₹500, G2 ₹400.', en: 'Gir Jungle Trail permit is booked online only at girlion.gujarat.gov.in: Indians ₹800 (Mon–Fri) / ₹1,000 (Sat, Sun, festivals) per vehicle, up to 6 persons. Guide: Naturalist ₹700, G1 ₹500, G2 ₹400.' },
        ],
      }]], {
        notes: [{ gu: '16 જૂનથી 15 ઓક્ટોબર સુધી ગીર જંગલ સફારી બંધ. દેવળિયા સફારી પાર્ક દર બુધવારે બંધ.', en: 'Gir jungle safari is closed from 16 June to 15 October. Devalia Safari Park is closed every Wednesday.' }],
      }),
      day({ gu: 'દિવસ 4 – જૂનાગઢ અને ગિરનાર', en: 'Day 4 – Junagadh and Girnar' }, ['junagadh-girnar']),
    ],
    budget: { items: [
      { gu: 'ગીર જીપ સફારી પરમિટ ₹800 (સોમ–શુક્ર) / ₹1,000 (શનિ, રવિ, તહેવાર) વાહન દીઠ, ગાઇડ અલગ (સત્તાવાર ગીર વન વિભાગ).', en: 'Gir jeep safari permit ₹800 (Mon–Fri) / ₹1,000 (Sat, Sun, festivals) per vehicle, guide extra (official Gir forest department).' },
      { gu: 'બીજી ફી: બાકી.', en: 'Other fees: pending.' },
    ] },
    note: NOT_OFFICIAL,
  },
  {
    slug: 'kutch-rann-dholavira',
    region: { gu: 'કચ્છ', en: 'Kutch' },
    title: { gu: 'કચ્છ: ગ્રેટ રણ – ધોળાવીરા – નારાયણ સરોવર', en: 'Kutch: Great Rann – Dholavira – Narayan Sarovar' },
    summary: {
      gu: 'ગ્રેટ રણ ઑફ કચ્છ, ધોળાવીરા અને નારાયણ સરોવર. રણોત્સવ 1 નવેમ્બર 2026 થી 7 માર્ચ 2027 (ગુજરાત ટુરિઝમ).',
      en: 'Great Rann of Kutch, Dholavira and Narayan Sarovar. Rann Utsav runs from 1 November 2026 to 7 March 2027 (Gujarat Tourism).',
    },
    days: 3,
    destinations: ['rann-of-kutch', 'dholavira', 'narayan-sarovar'],
    schedule: [
      day({ gu: 'દિવસ 1 – ગ્રેટ રણ ઑફ કચ્છ', en: 'Day 1 – Great Rann of Kutch' }, ['rann-of-kutch'], {
        notes: [{ gu: 'રણોત્સવ ધોરડો ગામ પાસે, 1 નવેમ્બર 2026 થી 7 માર્ચ 2027. રણ પરમિટ: સત્તાવાર પોર્ટલ પર તપાસો.', en: 'Rann Utsav is held near Dhordo village, from 1 November 2026 to 7 March 2027. Rann permit: check the official portal.' }],
      }),
      day({ gu: 'દિવસ 2 – ધોળાવીરા', en: 'Day 2 – Dholavira' }, ['dholavira']),
      day({ gu: 'દિવસ 3 – નારાયણ સરોવર', en: 'Day 3 – Narayan Sarovar' }, ['narayan-sarovar']),
    ],
    budget: { items: [{ gu: 'રણ પરમિટ ફી: સત્તાવાર પોર્ટલ પર તપાસો. બીજા દર: બાકી.', en: 'Rann permit fee: check the official portal. Other rates: pending.' }] },
    note: NOT_OFFICIAL,
  },

  {
    slug: 'dang-circuit',
    region: { gu: 'દક્ષિણ ગુજરાત', en: 'South Gujarat' },
    title: { gu: 'ડાંગ નેચર સર્કિટ', en: 'Dang Nature Circuit' },
    summary: { gu: 'ડાંગ પ્રદેશ, વઘઈ, ગીરા અને ગિરમાળ ધોધ, મહાલ, પૂર્ણા અને સાપુતારા માટે ત્રણ દિવસનું સૂચિત આયોજન.', en: 'A suggested three-day nature itinerary covering the Dang region, Waghai, Gira and Girmal waterfalls, Mahal, Purna and Saputara.' },
    days: 3,
    destinations: ['dang-region', 'waghai-botanical-garden', 'gira-waterfall', 'girmal-waterfall', 'mahal-eco-campsite', 'purna-wildlife-sanctuary', 'saputara'],
    schedule: [
      day({ gu: 'દિવસ 1 – ડાંગ અને વઘઈ વિસ્તાર', en: 'Day 1 – Dang and Waghai area' }, ['dang-region', 'waghai-botanical-garden', 'gira-waterfall']),
      day({ gu: 'દિવસ 2 – ગિરમાળ અને મહાલ', en: 'Day 2 – Girmal and Mahal' }, ['girmal-waterfall', 'mahal-eco-campsite']),
      day({ gu: 'દિવસ 3 – પૂર્ણા અને સાપુતારા', en: 'Day 3 – Purna and Saputara' }, ['purna-wildlife-sanctuary', 'saputara'], {
        notes: [{ gu: 'આ દિવસનો રોડ રૂટ લાંબો થઈ શકે છે. નીકળતાં પહેલાં Google Maps પર લાઇવ રૂટ તપાસો; જરૂર પડે તો સાપુતારા માટે અલગ દિવસ રાખો.', en: 'This day may involve a long drive. Check the live route in Google Maps before departure; consider a separate day for Saputara if needed.' }],
      }),
    ],
    budget: { items: [BUDGET_PENDING] },
    note: NOT_OFFICIAL,
  },
  {
    slug: 'dwarka-temple-circuit',
    region: { gu: 'સૌરાષ્ટ્ર', en: 'Saurashtra' },
    title: { gu: 'દ્વારકા મંદિર સર્કિટ', en: 'Dwarka Temple Circuit' },
    summary: { gu: 'દ્વારકાધીશ, રુક્મિણી દેવી, નાગેશ્વર અને બેટ દ્વારકાને જોડતો બે દિવસનો પ્લાન.', en: 'A two-day plan linking Dwarkadhish, Rukmini Devi, Nageshwar and Bet Dwarka.' },
    days: 2,
    destinations: ['dwarka', 'rukmini-temple', 'nageshwar-jyotirlinga', 'bet-dwarka'],
    schedule: [
      day({ gu: 'દિવસ 1 – દ્વારકા અને રુક્મિણી મંદિર', en: 'Day 1 – Dwarka and Rukmini Temple' }, ['dwarka', 'rukmini-temple']),
      day({ gu: 'દિવસ 2 – નાગેશ્વર અને બેટ દ્વારકા', en: 'Day 2 – Nageshwar and Bet Dwarka' }, ['nageshwar-jyotirlinga', 'bet-dwarka'], {
        notes: [{ gu: 'બેટ દ્વારકા જવા માટેની ફેરી/બોટ સેવા, સમય અને ઉપલબ્ધતા પ્રવાસ પહેલાં સ્થાનિક અથવા સત્તાવાર સ્ત્રોતથી ચકાસો.', en: 'Check ferry/boat service, timings and availability for Bet Dwarka with local or official sources before travelling.' }],
      }),
    ],
    budget: { items: [BUDGET_PENDING] },
    note: NOT_OFFICIAL,
  },
  {
    slug: 'marine-national-park-jamnagar',
    region: { gu: 'સૌરાષ્ટ્ર', en: 'Saurashtra' },
    title: { gu: 'જામનગર મરીન નેશનલ પાર્ક', en: 'Jamnagar Marine National Park' },
    summary: { gu: 'જામનગરના મરીન નેશનલ પાર્ક માટે એક દિવસનું આયોજન; ટાઇડ અને પરમિટની તપાસ જરૂરી.', en: 'A one-day plan for Jamnagar Marine National Park; tide and permit checks are essential.' },
    days: 1,
    destinations: ['marine-national-park'],
    schedule: [
      day({ gu: 'દિવસ 1 – મરીન નેશનલ પાર્ક', en: 'Day 1 – Marine National Park' }, ['marine-national-park'], {
        notes: [{ gu: 'દરિયાઈ વિસ્તારની મુલાકાત ટાઇડ, પરમિટ, હવામાન અને અધિકૃત બોટ/ગાઇડની ઉપલબ્ધતા પર આધારિત હોઈ શકે છે. જતાં પહેલાં વન વિભાગની સૂચના તપાસો.', en: 'Access to the marine area may depend on tides, permits, weather and authorized boat/guide availability. Check Forest Department guidance before visiting.' }],
      }),
    ],
    budget: { items: [BUDGET_PENDING] },
    note: NOT_OFFICIAL,
  },
  {
    slug: 'balaram-ambaji-nature',
    region: { gu: 'ઉત્તર ગુજરાત', en: 'North Gujarat' },
    title: { gu: 'બાલારામ–અંબાજી નેચર ટ્રિપ', en: 'Balaram–Ambaji Nature Trip' },
    summary: { gu: 'બાલારામ અંબાજી વન્યજીવ અભયારણ્ય માટેનો અલગ નેચર રૂટ.', en: 'A dedicated nature route for Balaram Ambaji Wildlife Sanctuary.' },
    days: 1,
    destinations: ['balaram-ambaji-wildlife-sanctuary'],
    schedule: [
      day({ gu: 'દિવસ 1 – બાલારામ અંબાજી અભયારણ્ય', en: 'Day 1 – Balaram Ambaji Sanctuary' }, ['balaram-ambaji-wildlife-sanctuary'], {
        notes: [{ gu: 'વન્યજીવ અભયારણ્યમાં પ્રવેશ, માર્ગની સ્થિતિ અને પરવાનગી અંગે જતાં પહેલાં વન વિભાગ પાસે ખાતરી કરો.', en: 'Confirm sanctuary access, road conditions and any permissions with the Forest Department before travelling.' }],
      }),
    ],
    budget: { items: [BUDGET_PENDING] },
    note: NOT_OFFICIAL,
  },
  {
    slug: 'shamlaji-polo-forest',
    region: { gu: 'ઉત્તર ગુજરાત', en: 'North Gujarat' },
    title: { gu: 'શામળાજી અને પોળો ફોરેસ્ટ', en: 'Shamlaji and Polo Forest' },
    summary: { gu: 'શામળાજી મંદિર અને પોળો ફોરેસ્ટ માટે બે દિવસનો હેરિટેજ અને નેચર રૂટ.', en: 'A two-day heritage and nature route for Shamlaji Temple and Polo Forest.' },
    days: 2,
    destinations: ['shamlaji-temple', 'polo-forest'],
    schedule: [
      day({ gu: 'દિવસ 1 – શામળાજી મંદિર', en: 'Day 1 – Shamlaji Temple' }, ['shamlaji-temple']),
      day({ gu: 'દિવસ 2 – પોળો ફોરેસ્ટ', en: 'Day 2 – Polo Forest' }, ['polo-forest'], {
        notes: [{ gu: 'પોળો ફોરેસ્ટમાં જતાં પહેલાં હવામાન, રસ્તાની સ્થિતિ અને સ્થાનિક પ્રવેશ/ગાઇડની માહિતી તપાસો.', en: 'Check weather, road conditions and local access/guide information before visiting Polo Forest.' }],
      }),
    ],
    budget: { items: [BUDGET_PENDING] },
    note: NOT_OFFICIAL,
  },
  {
    slug: 'ratanmahal-sanctuary',
    region: { gu: 'મધ્ય ગુજરાત', en: 'Central Gujarat' },
    title: { gu: 'રતનમહાલ વન્યજીવ સફર', en: 'Ratanmahal Wildlife Escape' },
    summary: { gu: 'રતનમહાલ સ્લોથ બેર અભયારણ્ય માટેનો અલગ નેચર પ્રવાસ.', en: 'A dedicated nature trip to Ratanmahal Sloth Bear Sanctuary.' },
    days: 1,
    destinations: ['ratanmahal-sloth-bear-sanctuary'],
    schedule: [
      day({ gu: 'દિવસ 1 – રતનમહાલ અભયારણ્ય', en: 'Day 1 – Ratanmahal Sanctuary' }, ['ratanmahal-sloth-bear-sanctuary'], {
        notes: [{ gu: 'દૂરના જંગલ વિસ્તાર માટે રસ્તો, પ્રવેશ અને સ્થાનિક માર્ગદર્શક અંગે અગાઉથી ખાતરી કરો.', en: 'For this remote forest area, confirm road access, entry and local guide arrangements in advance.' }],
      }),
    ],
    budget: { items: [BUDGET_PENDING] },
    note: NOT_OFFICIAL,
  },
  {
    slug: 'palitana-shatrunjaya',
    region: { gu: 'સૌરાષ્ટ્ર', en: 'Saurashtra' },
    title: { gu: 'પાલિતાણા શત્રુંજય યાત્રા', en: 'Palitana Shatrunjaya Pilgrimage' },
    summary: { gu: 'પાલિતાણા અને શત્રુંજય ટેકરી માટે એક દિવસનું યાત્રા આયોજન.', en: 'A one-day pilgrimage plan for Palitana and Shatrunjaya Hill.' },
    days: 1,
    destinations: ['palitana'],
    schedule: [
      day({ gu: 'દિવસ 1 – પાલિતાણા શત્રુંજય', en: 'Day 1 – Palitana Shatrunjaya' }, ['palitana'], {
        notes: [{ gu: 'ટેકરી ચઢાણ માટે મંદિર/યાત્રા સંચાલનના હાલના નિયમો, સમય અને શારીરિક તૈયારી અગાઉથી તપાસો.', en: 'Check current temple/pilgrimage rules, timings and the physical demands of the hill climb in advance.' }],
      }),
    ],
    budget: { items: [BUDGET_PENDING] },
    note: NOT_OFFICIAL,
  },
  {
    slug: 'sarangpur-temple',
    region: { gu: 'સૌરાષ્ટ્ર', en: 'Saurashtra' },
    title: { gu: 'સારંગપુર હનુમાન મંદિર યાત્રા', en: 'Sarangpur Hanuman Temple Visit' },
    summary: { gu: 'સારંગપુર BAPS સ્વામિનારાયણ મંદિર માટેનો અલગ યાત્રા રૂટ.', en: 'A dedicated visit plan for BAPS Swaminarayan Mandir, Sarangpur.' },
    days: 1,
    destinations: ['sarangpur-swaminarayan-mandir'],
    schedule: [
      day({ gu: 'દિવસ 1 – સારંગપુર મંદિર', en: 'Day 1 – Sarangpur Temple' }, ['sarangpur-swaminarayan-mandir'], {
        notes: [{ gu: 'દર્શન, આરતી અને મુલાકાતીઓ માટેના હાલના નિયમો મંદિરની સત્તાવાર માહિતી પરથી તપાસો.', en: 'Check current darshan, aarti and visitor rules through the temple’s official information.' }],
      }),
    ],
    budget: { items: [BUDGET_PENDING] },
    note: NOT_OFFICIAL,
  },
  {
    slug: 'kutch-west-circuit',
    region: { gu: 'કચ્છ', en: 'Kutch' },
    title: { gu: 'પશ્ચિમ કચ્છ સર્કિટ', en: 'West Kutch Circuit' },
    summary: { gu: 'માંડવી, વિજય વિલાસ પેલેસ, માતાનો મઢ, લખપત અને કોટેશ્વર માટે ત્રણ દિવસનો રૂટ.', en: 'A three-day route for Mandvi, Vijay Vilas Palace, Mata no Madh, Lakhpat and Koteshwar.' },
    days: 3,
    destinations: ['mandvi-beach', 'vijay-vilas-palace', 'mata-no-madh', 'lakhpat-fort', 'koteshwar-temple'],
    schedule: [
      day({ gu: 'દિવસ 1 – માંડવી અને વિજય વિલાસ પેલેસ', en: 'Day 1 – Mandvi and Vijay Vilas Palace' }, ['mandvi-beach', 'vijay-vilas-palace']),
      day({ gu: 'દિવસ 2 – માતાનો મઢ', en: 'Day 2 – Mata no Madh' }, ['mata-no-madh']),
      day({ gu: 'દિવસ 3 – લખપત અને કોટેશ્વર', en: 'Day 3 – Lakhpat and Koteshwar' }, ['lakhpat-fort', 'koteshwar-temple'], {
        notes: [{ gu: 'પશ્ચિમ કચ્છમાં અંતર લાંબું હોઈ શકે છે. રસ્તાની સ્થિતિ અને પરત ફરવાનો સમય લાઇવ Maps પર તપાસો; જરૂર પડે તો એક વધારાનો દિવસ રાખો.', en: 'Distances in western Kutch can be long. Check live Maps routes and return time; add an extra day if needed.' }],
      }),
    ],
    budget: { items: [BUDGET_PENDING] },
    note: NOT_OFFICIAL,
  },
  {
    slug: 'narmada-eco-circuit',
    region: { gu: 'મધ્ય ગુજરાત', en: 'Central Gujarat' },
    title: { gu: 'નર્મદા નેચર અને હેરિટેજ સર્કિટ', en: 'Narmada Nature and Heritage Circuit' },
    summary: { gu: 'કબીરવડ, સ્ટેચ્યુ ઓફ યુનિટી, ઝરવાણી ધોધ અને શૂલપાણેશ્વર માટે ત્રણ દિવસનું આયોજન.', en: 'A three-day plan for Kabirvad, the Statue of Unity, Zarwani Waterfall and Shoolpaneshwar.' },
    days: 3,
    destinations: ['kabirvad', 'statue-of-unity', 'zarwani-waterfall', 'shoolpaneshwar-sanctuary'],
    schedule: [
      day({ gu: 'દિવસ 1 – કબીરવડ', en: 'Day 1 – Kabirvad' }, ['kabirvad']),
      day({ gu: 'દિવસ 2 – સ્ટેચ્યુ ઓફ યુનિટી અને ઝરવાણી', en: 'Day 2 – Statue of Unity and Zarwani' }, ['statue-of-unity', 'zarwani-waterfall'], {
        notes: [{ gu: 'સ્ટેચ્યુ ઓફ યુનિટી સોમવારે બંધ રહે છે; મુલાકાતની તારીખ તે મુજબ પસંદ કરો.', en: 'The Statue of Unity is closed on Mondays; plan the visit date accordingly.' }],
      }),
      day({ gu: 'દિવસ 3 – શૂલપાણેશ્વર અભયારણ્ય', en: 'Day 3 – Shoolpaneshwar Sanctuary' }, ['shoolpaneshwar-sanctuary'], {
        notes: [{ gu: 'અભયારણ્યમાં પ્રવેશ અને રસ્તાની સ્થિતિ અંગે વન વિભાગ પાસે અગાઉથી ખાતરી કરો.', en: 'Confirm sanctuary access and road conditions with the Forest Department in advance.' }],
      }),
    ],
    budget: { items: [BUDGET_PENDING] },
    note: NOT_OFFICIAL,
  },


  {
    slug: 'diu-extension',
    region: { gu: 'દીવ એક્સટેન્શન', en: 'Diu Extension' },
    title: { gu: 'દીવ કોસ્ટલ એક્સટેન્શન', en: 'Diu Coastal Extension' },
    summary: { gu: 'ગુજરાત પ્રવાસ સાથે અલગથી જોડી શકાય એવો દીવનો એક દિવસનો દરિયાકાંઠાનો પ્રવાસ. દીવ કેન્દ્રશાસિત પ્રદેશ છે.', en: 'A one-day coastal extension that can be added separately to a Gujarat trip. Diu is a Union Territory.' },
    days: 1,
    destinations: ['diu'],
    schedule: [
      day({ gu: 'દિવસ 1 – દીવ', en: 'Day 1 – Diu' }, ['diu'], {
        notes: [{ gu: 'દીવ ગુજરાત રાજ્યમાં નથી; આ રૂટ અલગ એક્સટેન્શન તરીકે રાખ્યો છે. બીચ પ્રવૃત્તિઓ અને સ્થળોના સમય સ્થાનિક રીતે ચકાસો.', en: 'Diu is not part of Gujarat state; this route is kept as a separate extension. Confirm beach activities and attraction timings locally.' }],
      }),
    ],
    budget: { items: [BUDGET_PENDING] },
    note: NOT_OFFICIAL,
  },

];

// Route fields used by the "open route in Google Maps" button: the places in suggested order.
export const tripPlans = plans.map((p) => {
  const qs = p.destinations.map((s) => D(s).mapsQuery);
  return { ...p, mapsDestination: qs[qs.length - 1], mapsWaypoints: qs.slice(0, -1) };
});

export const getTripPlan = (slug) => tripPlans.find((p) => p.slug === slug);
