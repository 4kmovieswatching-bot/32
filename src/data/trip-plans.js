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
];

// Route fields used by the "open route in Google Maps" button: the places in suggested order.
export const tripPlans = plans.map((p) => {
  const qs = p.destinations.map((s) => D(s).mapsQuery);
  return { ...p, mapsDestination: qs[qs.length - 1], mapsWaypoints: qs.slice(0, -1) };
});

export const getTripPlan = (slug) => tripPlans.find((p) => p.slug === slug);
