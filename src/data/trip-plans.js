// Trip plans. No clock times, distances or travel times on purpose (they are not verified):
// Google Maps shows live distance and time. The order of places is a suggestion, not an official itinerary.
import { destinations } from './destinations';
import { circuitRoute } from '../lib/format';
import { TRIP_ROUTE_ASSIGNMENTS } from './trip-route-assignments';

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
        notes: [{ gu: 'ગીરા ધોધ મોસમી છે અને વરસાદ પછી જ સારો પ્રવાહ જોવા મળે છે; મુલાકાત પહેલાં પાણીનો પ્રવાહ, સ્થાનિક પ્રવેશ અને રસ્તાની સ્થિતિની ખાતરી કરો. પ્રવેશ ફી સત્તાવાર પેજ પર દર્શાવેલી નથી: સ્થળ પર પૂછો.', en: 'Gira Waterfall is seasonal and is best seen after the rains; confirm current water flow, local access and road conditions before visiting. No entry fee is published on the official page: confirm locally.' }],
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
        notes: [{ gu: 'સ્ટેચ્યુ ઓફ યુનિટી સોમવારે બંધ રહે છે. સત્તાવાર ટિકિટ પોર્ટલ મુજબ પ્રતિમાનો સમય સવારે 8 થી સાંજે 7 અને છેલ્લો પ્રવેશ સાંજે 6 વાગ્યે છે; બુકિંગ પહેલાં ફરી તપાસો.', en: 'The Statue of Unity is closed on Mondays. The official ticket portal currently lists monument hours as 8 AM–7 PM, with last entry at 6 PM; recheck before booking.' }],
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
      day({ gu: 'દિવસ 2 – રાણકી વાવ અને મોઢેરા', en: 'Day 2 – Rani ki Vav and Modhera' }, ['rani-ki-vav', 'modhera-sun-temple'], {
        notes: [{ gu: 'રાણકી વાવ અને મોઢેરા સૂર્ય મંદિરના હાલના સમય, ટિકિટ અને સાપ્તાહિક બંધની માહિતી નીકળતાં પહેલાં સત્તાવાર રીતે તપાસો.', en: 'Confirm current opening hours, tickets and weekly closures for Rani ki Vav and Modhera Sun Temple through official sources before setting out.' }],
      }),
    ],
    budget: { items: [{ gu: 'રાણકી વાવ અને મોઢેરાની ફી આ પ્લાનમાં ચકાસેલી નથી: બાકી; દરેક સ્થળ પેજ જુઓ.', en: 'Fees for Rani ki Vav and Modhera are not verified in this plan: pending; see each place page.' }] },
    note: NOT_OFFICIAL,
  },
  {
    slug: 'saurashtra-somnath-gir-dwarka',
    region: { gu: 'સૌરાષ્ટ્ર', en: 'Saurashtra' },
    title: { gu: 'સૌરાષ્ટ્ર: દ્વારકા – સોમનાથ – ગીર – આંબરડી – જૂનાગઢ', en: 'Saurashtra: Dwarka – Somnath – Gir – Ambardi – Junagadh' },
    summary: {
      gu: 'દ્વારકા, સોમનાથ, ગીર, આંબરડી અને જૂનાગઢનો સૌરાષ્ટ્ર પ્રવાસ. ગીર જંગલ સફારી 16 જૂનથી 15 ઓક્ટોબર બંધ; દેવળિયા સફારી પાર્ક દર બુધવારે બંધ.',
      en: 'A Saurashtra trip through Dwarka, Somnath, Gir, Ambardi and Junagadh. Gir jungle safari is closed 16 June–15 October; Devalia Safari Park is closed every Wednesday.',
    },
    days: 5,
    destinations: ['dwarka', 'somnath', 'gir-national-park', 'ambardi-safari-park', 'junagadh-girnar'],
    schedule: [
      day({ gu: 'દિવસ 1 – દ્વારકા', en: 'Day 1 – Dwarka' }, ['dwarka']),
      day({ gu: 'દિવસ 2 – સોમનાથ', en: 'Day 2 – Somnath' }, ['somnath'], {
        notes: [{ gu: 'દ્વારકાથી સોમનાથ જવાનો દિવસ લાંબો ટ્રાન્સફર બની શકે છે. Google Maps પર લાઇવ રૂટ તપાસો; જરૂર લાગે તો પોરબંદર પાસે વિરામ/રાત રોકાવાની યોજના બનાવો. આ આરામદાયક પ્લાનમાં દ્વારકા અને સોમનાથ માટે અલગ દિવસ રાખ્યા છે.', en: 'The transfer from Dwarka to Somnath can make this a long travel day. Check the live route in Google Maps; consider a break or overnight stop near Porbandar if needed. This relaxed plan keeps separate days for Dwarka and Somnath.' }],
      }),
      day({ gu: 'દિવસ 3 – ગીર નેશનલ પાર્ક', en: 'Day 3 – Gir National Park' }, [['gir-national-park', {
        details: [
          { gu: 'ગીર જંગલ સફારીનું ઇ-પરમિટ સત્તાવાર girlion.gujarat.gov.in પરથી જ બુક કરો. પરમિટમાં ગાઇડ અને સફારી વાહનનો ખર્ચ સામેલ નથી; આ બંનેના હાલના દર બુકિંગ પહેલાં સત્તાવાર પોર્ટલ/અધિકૃત વ્યવસ્થા પરથી તપાસો. દરેક મુલાકાતીએ મૂળ ફોટો ઓળખપત્ર સાથે રાખવું.', en: 'Book the Gir Jungle Safari e-permit only through the official girlion.gujarat.gov.in portal. The permit does not include guide or safari vehicle charges; check their current rates through the official portal/authorised arrangements before booking. Every visitor must carry original photo ID.' },
        ],
      }]], {
        notes: [{ gu: '16 જૂનથી 15 ઓક્ટોબર સુધી ગીર જંગલ સફારી બંધ. દેવળિયા સફારી પાર્ક દર બુધવારે બંધ.', en: 'Gir jungle safari is closed from 16 June to 15 October. Devalia Safari Park is closed every Wednesday.' }],
      }),
      day({ gu: 'દિવસ 4 – આંબરડી સફારી પાર્ક', en: 'Day 4 – Ambardi Safari Park' }, ['ambardi-safari-park']),
      day({ gu: 'દિવસ 5 – જૂનાગઢ અને ગિરનાર', en: 'Day 5 – Junagadh and Girnar' }, ['junagadh-girnar']),
    ],
    budget: { items: [
      { gu: 'ગીર સફારી પરમિટ, ગાઇડ અને વાહનના હાલના દર અલગથી તપાસો; પરમિટમાં ગાઇડ અને વાહન સામેલ નથી. સત્તાવાર બુકિંગ: girlion.gujarat.gov.in.', en: 'Check current Gir safari permit, guide and vehicle charges separately; the permit does not include guide or vehicle fees. Official booking: girlion.gujarat.gov.in.' },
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
      day({ gu: 'દિવસ 2 – ધોળાવીરા', en: 'Day 2 – Dholavira' }, ['dholavira'], {
        notes: [{ gu: 'ધોળાવીરા ભુજથી આશરે 250 કિમી દૂર છે; સ્થળ પર ગેસ્ટહાઉસનો વિકલ્પ દર્શાવાયો છે. આ દૂરના સ્થળ માટે રાત રોકાવાની વ્યવસ્થા અને આગળનો માર્ગ પહેલાંથી નક્કી કરો.', en: 'Dholavira is about 250 km from Bhuj; an on-site guesthouse is listed. Arrange an overnight stay and check the onward route in advance for this remote destination.' }],
      }),
      day({ gu: 'દિવસ 3 – નારાયણ સરોવર', en: 'Day 3 – Narayan Sarovar' }, ['narayan-sarovar'], {
        notes: [{ gu: 'ધોળાવીરાથી નારાયણ સરોવરનો માર્ગ લાંબો હોઈ શકે છે. Google Maps પર લાઇવ રૂટ તપાસો અને દિવસના અંતે પહોંચવાની ઉતાવળ ન કરો; જરૂર હોય તો આને અલગ પશ્ચિમ કચ્છ પ્રવાસ બનાવો.', en: 'The transfer from Dholavira to Narayan Sarovar may be lengthy. Check the live route in Google Maps and avoid rushing to arrive late; consider making this a separate western Kutch trip if needed.' }],
      }),
    ],
    budget: { items: [{ gu: 'રણ પરમિટ ફી: સત્તાવાર પોર્ટલ પર તપાસો. બીજા દર: બાકી.', en: 'Rann permit fee: check the official portal. Other rates: pending.' }] },
    note: NOT_OFFICIAL,
  },
  {
    slug: 'surat-city-coast',
    region: { gu: 'દક્ષિણ ગુજરાત', en: 'South Gujarat' },
    title: { gu: 'સુરત શહેર અને દરિયાકિનારો', en: 'Surat City & Coastal Escape' },
    summary: { gu: 'સુરતના વારસા અને સ્થાનિક અનુભવ સાથે ડુમસ બીચનો આરામદાયક પ્રવાસ.', en: 'A relaxed city break combining Surat heritage and local experiences with Dumas Beach.' },
    days: 2,
    destinations: ['surat-city', 'dumas-beach'],
    schedule: [
      day({ gu: 'દિવસ 1 – સુરત શહેર', en: 'Day 1 – Surat City' }, ['surat-city']),
      day({ gu: 'દિવસ 2 – ડુમસ બીચ', en: 'Day 2 – Dumas Beach' }, ['dumas-beach'], {
        notes: [{ gu: 'દરિયાની સ્થિતિ તપાસો અને દિવસના અજવાળામાં જ મુલાકાત લો.', en: 'Check sea conditions and visit in daylight.' }],
      }),
    ],
    note: NOT_OFFICIAL,
  },
  {
    slug: 'valsad-coast-hills',
    region: { gu: 'દક્ષિણ ગુજરાત', en: 'South Gujarat' },
    title: { gu: 'વલસાડ: બીચ, ટેકરી અને હિલ સ્ટેશન', en: 'Valsad: Beach, Hill & Viewpoints' },
    summary: { gu: 'તિથલ બીચ, પરનેરા હિલ અને વિલ્સન હિલ્સને જોડતો ત્રણ દિવસનો પ્રવાસ.', en: 'A three-day route linking Tithal Beach, Parnera Hill and Wilson Hills.' },
    days: 3,
    destinations: ['tithal-beach', 'parnera-hill', 'wilson-hills'],
    schedule: [
      day({ gu: 'દિવસ 1 – તિથલ બીચ', en: 'Day 1 – Tithal Beach' }, ['tithal-beach']),
      day({ gu: 'દિવસ 2 – પરનેરા હિલ', en: 'Day 2 – Parnera Hill' }, ['parnera-hill']),
      day({ gu: 'દિવસ 3 – વિલ્સન હિલ્સ', en: 'Day 3 – Wilson Hills' }, ['wilson-hills']),
    ],
    note: NOT_OFFICIAL,
  },
  {
    slug: 'navsari-vansda-unai',
    region: { gu: 'દક્ષિણ ગુજરાત', en: 'South Gujarat' },
    title: { gu: 'નવસારી: વાંસદા અને ઉનાઈ', en: 'Navsari: Vansda & Unai' },
    summary: { gu: 'વાંસદા નેશનલ પાર્કની હરિયાળી અને ઉનાઈના ધાર્મિક-પ્રાકૃતિક સ્થળો.', en: 'A nature-and-culture break around Vansda National Park and Unai.' },
    days: 2,
    destinations: ['vansda-national-park', 'unai-hot-springs'],
    schedule: [
      day({ gu: 'દિવસ 1 – વાંસદા નેશનલ પાર્ક', en: 'Day 1 – Vansda National Park' }, ['vansda-national-park'], {
        notes: [{ gu: 'ગુજરાત ટુરિઝમ મુજબ પ્રી-મોન્સૂનથી શિયાળો પક્ષી અને વનસ્પતિ નિરીક્ષણ માટે સારો સમય છે; બે દિવસનું field visit સૂચવાય છે. પ્રવેશ અને ગાઇડ અંગે વન વિભાગની હાલની સૂચનાઓ તપાસો.', en: 'Gujarat Tourism recommends the pre-monsoon to winter period for birds and plant life and suggests two days in the field. Check current Forest Department guidance for access and guides.' }],
      }),
      day({ gu: 'દિવસ 2 – ઉનાઈ માતા મંદિર અને ગરમ પાણીના કુંડ', en: 'Day 2 – Unai Temple & Hot Springs' }, ['unai-hot-springs']),
    ],
    note: NOT_OFFICIAL,
  },
  {
    slug: 'dang-wilderness',
    region: { gu: 'ડાંગ', en: 'Dang' },
    title: { gu: 'ડાંગના જંગલો અને ધોધ', en: 'Dang Forests & Waterfalls' },
    summary: { gu: 'ડાંગ પ્રદેશ, વઘઈ બોટનિકલ ગાર્ડન, ગિરમાળ, પૂર્ણા અને મહાલનો પ્રકૃતિ પ્રવાસ.', en: 'A nature-focused circuit through Dang, Waghai Botanical Garden, Girmal, Purna and Mahal.' },
    days: 3,
    destinations: ['dang-region', 'waghai-botanical-garden', 'girmal-waterfall', 'purna-wildlife-sanctuary', 'mahal-eco-campsite'],
    schedule: [
      day({ gu: 'દિવસ 1 – ડાંગ અને વઘઈ', en: 'Day 1 – Dang & Waghai' }, ['dang-region', 'waghai-botanical-garden']),
      day({ gu: 'દિવસ 2 – ગિરમાળ ધોધ', en: 'Day 2 – Girmal Waterfall' }, ['girmal-waterfall'], {
        notes: [{ gu: 'ગિરમાળ ધોધ ચોમાસામાં વધુ સુંદર હોય છે. મુલાકાત પહેલાં વરસાદ, પાણીનો પ્રવાહ અને રસ્તાની સ્થિતિ તપાસો.', en: 'Girmal Waterfall is at its best during the monsoon. Check rainfall, current water flow and road conditions before visiting.' }],
      }),
      day({ gu: 'દિવસ 3 – પૂર્ણા અભયારણ્ય અને મહાલ', en: 'Day 3 – Purna Sanctuary & Mahal' }, ['purna-wildlife-sanctuary', 'mahal-eco-campsite'], {
        notes: [{ gu: 'મહાલ કેમ્પસાઇટ પૂર્ણા વન્યજીવ અભયારણ્યની અંદર છે; ગુજરાત ટુરિઝમ મુજબ કેમ્પસાઇટ માટે ઑક્ટોબરથી માર્ચ સારો સમય છે. જંગલ પ્રવેશ, પરમિટ અને રહેવાની ઉપલબ્ધતા પહેલાંથી સત્તાવાર રીતે તપાસો.', en: 'Mahal Eco Campsite is inside Purna Wildlife Sanctuary; Gujarat Tourism lists October to March as the best season for the campsite. Confirm forest access, permits and accommodation availability with the relevant authorities in advance.' }],
      }),
    ],
    note: NOT_OFFICIAL,
  },
  {
    slug: 'tapi-heritage',
    region: { gu: 'તાપી', en: 'Tapi' },
    title: { gu: 'તાપી: ઉકાઈ ડેમ અને સોનગઢ કિલ્લો', en: 'Tapi: Ukai Dam & Songadh Fort' },
    summary: { gu: 'તાપી જિલ્લાના જળાશય અને ઐતિહાસિક સ્થળોને જોડતો ટૂંકો પ્રવાસ.', en: 'A short Tapi district trip connecting the reservoir and a historic fort.' },
    days: 2,
    destinations: ['songadh-fort', 'ukai-dam'],
    schedule: [
      day({ gu: 'દિવસ 1 – સોનગઢ કિલ્લો', en: 'Day 1 – Songadh Fort' }, ['songadh-fort']),
      day({ gu: 'દિવસ 2 – ઉકાઈ ડેમ', en: 'Day 2 – Ukai Dam' }, ['ukai-dam']),
    ],
    note: NOT_OFFICIAL,
  },
  {
    slug: 'bharuch-narmada-nature',
    region: { gu: 'મધ્ય અને દક્ષિણ ગુજરાત', en: 'Central & South Gujarat' },
    title: { gu: 'નર્મદા કિનારો અને પ્રકૃતિ', en: 'Narmada River & Nature Trail' },
    summary: { gu: 'કબીરવડથી ઝરવાણી ધોધ અને શૂલપાણેશ્વર સુધીનો પ્રકૃતિ આધારિત પ્રવાસ.', en: 'A nature-led route from Kabirvad to Zarwani Waterfall and Shoolpaneshwar.' },
    days: 2,
    destinations: ['kabirvad', 'zarwani-waterfall', 'shoolpaneshwar-sanctuary'],
    schedule: [
      day({ gu: 'દિવસ 1 – કબીરવડ', en: 'Day 1 – Kabirvad' }, ['kabirvad']),
      day({ gu: 'દિવસ 2 – ઝરવાણી અને શૂલપાણેશ્વર', en: 'Day 2 – Zarwani & Shoolpaneshwar' }, ['zarwani-waterfall', 'shoolpaneshwar-sanctuary'], {
        notes: [{ gu: 'ધોધ અને અભયારણ્ય માટે હવામાન, સ્થાનિક માર્ગ અને વન વિભાગની સૂચનાઓ તપાસો.', en: 'Check weather, local road conditions and Forest Department guidance for the waterfall and sanctuary.' }],
      }),
    ],
    note: NOT_OFFICIAL,
  },
  {
    slug: 'ahmedabad-lothal',
    region: { gu: 'મધ્ય ગુજરાત', en: 'Central Gujarat' },
    title: { gu: 'અમદાવાદ અને લોથલ હેરિટેજ પ્રવાસ', en: 'Ahmedabad & Lothal Heritage Trip' },
    summary: { gu: 'અમદાવાદના શહેર અનુભવ સાથે લોથલના હડપ્પીય અવશેષોનો પ્રવાસ.', en: 'Combine Ahmedabad city experiences with the Harappan archaeological site at Lothal.' },
    days: 2,
    destinations: ['ahmedabad', 'lothal'],
    schedule: [
      day({ gu: 'દિવસ 1 – અમદાવાદ', en: 'Day 1 – Ahmedabad' }, ['ahmedabad']),
      day({ gu: 'દિવસ 2 – લોથલ', en: 'Day 2 – Lothal' }, ['lothal'], {
        notes: [{ gu: 'લોથલ મ્યુઝિયમની હાલની સ્થિતિ, સ્થળ, સમય અને ફીની પુષ્ટિ જરૂરી છે. ASIના 11 જૂન 2024ના આદેશમાં જૂના મ્યુઝિયમ ભવનને તોડી પાડતા પહેલાં ખાલી કરવાનો નિર્દેશ હતો; પ્રવાસ પહેલાં ASI/સ્થાનિક અધિકારી પાસે તપાસો.', en: 'Lothal museum status, location, hours and fee require confirmation. An ASI order dated 11 June 2024 directed the old museum building to be vacated before demolition; check with ASI/local authorities before travelling.' }],
      }),
    ],
    note: NOT_OFFICIAL,
  },
  {
    slug: 'central-gujarat-culture',
    region: { gu: 'મધ્ય અને પૂર્વ ગુજરાત', en: 'Central & East Gujarat' },
    title: { gu: 'મધ્ય ગુજરાત: આણંદ, ડાકોર અને રતનમહાલ', en: 'Central Gujarat: Anand, Dakor & Ratanmahal' },
    summary: { gu: 'ડેરી વારસો, ડાકોરનું મંદિર અને રતનમહાલના જંગલ વિસ્તારનો પ્રવાસ.', en: 'A mixed heritage-and-nature trip covering dairy heritage, Dakor temple and Ratanmahal forest.' },
    days: 3,
    destinations: ['amul-dairy-museum', 'dakor-ranchhodraiji-temple', 'ratanmahal-sloth-bear-sanctuary'],
    schedule: [
      day({ gu: 'દિવસ 1 – આણંદનું અમૂલ ડેરી મ્યુઝિયમ', en: 'Day 1 – Amul Dairy Museum, Anand' }, ['amul-dairy-museum']),
      day({ gu: 'દિવસ 2 – ડાકોર', en: 'Day 2 – Dakor' }, ['dakor-ranchhodraiji-temple']),
      day({ gu: 'દિવસ 3 – રતનમહાલ અભયારણ્ય', en: 'Day 3 – Ratanmahal Sanctuary' }, ['ratanmahal-sloth-bear-sanctuary'], {
        notes: [{ gu: 'રતનમહાલ માટે વન વિભાગની તાજી પ્રવેશ અને માર્ગદર્શિકા તપાસો.', en: 'Check the Forest Department’s latest access and visitor guidance for Ratanmahal.' }],
      }),
    ],
    note: NOT_OFFICIAL,
  },
  {
    slug: 'north-gujarat-forests',
    region: { gu: 'ઉત્તર અને ઉત્તર-પૂર્વ ગુજરાત', en: 'North & North-East Gujarat' },
    title: { gu: 'ઉત્તર ગુજરાત: અંબાજી, શામળાજી અને પોલો ફોરેસ્ટ', en: 'North Gujarat: Balaram, Shamlaji & Polo Forest' },
    summary: { gu: 'અરવલ્લીની ટેકરીઓ, વન્યજીવન અને પ્રાચીન સ્થળોનો વિસ્તૃત પ્રવાસ.', en: 'A multi-day journey through Aravalli hills, wildlife and heritage landscapes.' },
    days: 3,
    destinations: ['balaram-ambaji-wildlife-sanctuary', 'shamlaji-temple', 'polo-forest'],
    schedule: [
      day({ gu: 'દિવસ 1 – બાલારામ-અંબાજી અભયારણ્ય', en: 'Day 1 – Balaram-Ambaji Sanctuary' }, ['balaram-ambaji-wildlife-sanctuary'], {
        notes: [{ gu: 'ગુજરાત ટુરિઝમ મુજબ અહીં સંગઠિત ઇકો-ટુરિઝમ હાલમાં ઉપલબ્ધ નથી. જંગલમાં પ્રવેશ, ટ્રેકિંગ અથવા માર્ગદર્શકની સુવિધા ઉપલબ્ધ છે એવું માની ન લો; વન વિભાગ પાસેથી હાલની પરવાનગી અને સૂચનાઓ મેળવો.', en: 'Gujarat Tourism says organised ecotourism is not currently in place here. Do not assume forest entry, trekking or guide services are available; obtain current permissions and guidance from the Forest Department.' }],
      }),
      day({ gu: 'દિવસ 2 – શામળાજી મંદિર', en: 'Day 2 – Shamlaji Temple' }, ['shamlaji-temple']),
      day({ gu: 'દિવસ 3 – પોલો ફોરેસ્ટ', en: 'Day 3 – Polo Forest' }, ['polo-forest'], {
        notes: [{ gu: 'વન વિસ્તારમાં જતાં પહેલાં સ્થાનિક પ્રવેશ નિયમો, હવામાન અને માર્ગની સ્થિતિ તપાસો.', en: 'Check local forest access rules, weather and road conditions before visiting.' }],
      }),
    ],
    note: NOT_OFFICIAL,
  },
  {
    slug: 'little-rann-wild-ass',
    region: { gu: 'ઉત્તર-પશ્ચિમ ગુજરાત', en: 'North-West Gujarat' },
    title: { gu: 'લિટલ રણ: જંગલી ગધેડા અભયારણ્ય', en: 'Little Rann: Wild Ass Sanctuary' },
    summary: { gu: 'લિટલ રણના અનોખા ખારાપાટ અને જંગલી ગધેડાના નિવાસસ્થાનનો એક દિવસનો પ્રવાસ.', en: 'A day trip into the salt flats and habitat of the Wild Ass Sanctuary.' },
    days: 1,
    destinations: ['little-rann-wild-ass-sanctuary'],
    schedule: [
      day({ gu: 'દિવસ 1 – લિટલ રણ અભયારણ્ય', en: 'Day 1 – Little Rann Sanctuary' }, ['little-rann-wild-ass-sanctuary'], {
        notes: [{ gu: 'અભયારણ્યમાં મુલાકાતની મોસમ 16 ઑક્ટોબરથી 15 જૂન છે; શિયાળામાં (ખાસ કરીને નવેમ્બરથી ફેબ્રુઆરી) પક્ષી નિરીક્ષણ માટે સારો સમય છે. સફારી પરમિટ, પ્રવેશદ્વાર અને અધિકૃત માર્ગદર્શક અંગે અગાઉથી ખાતરી કરો.', en: 'The sanctuary visitor season is 16 October to 15 June; winter (especially November to February) is a good period for birdwatching. Confirm safari permits, entry gate and authorised guide arrangements in advance.' }],
      }),
    ],
    note: NOT_OFFICIAL,
  },
  {
    slug: 'dwarka-jamnagar-rajkot',
    region: { gu: 'સૌરાષ્ટ્ર', en: 'Saurashtra' },
    title: { gu: 'દ્વારકા, જામનગર, મોરબી અને રાજકોટ સર્કિટ', en: 'Dwarka, Jamnagar, Morbi & Rajkot Circuit' },
    summary: { gu: 'દ્વારકાના ધાર્મિક સ્થળોથી જામનગરના મરીન નેશનલ પાર્ક અને રાજકોટ-મોરબીના વારસા સુધીનો પ્રવાસ.', en: 'From Dwarka’s pilgrimage sites to Jamnagar’s Marine National Park and the heritage of Morbi and Rajkot.' },
    days: 5,
    destinations: ['bet-dwarka', 'nageshwar-jyotirlinga', 'rukmini-temple', 'marine-national-park', 'morbi-heritage', 'watson-museum'],
    schedule: [
      day({ gu: 'દિવસ 1 – બેટ દ્વારકા', en: 'Day 1 – Bet Dwarka' }, ['bet-dwarka']),
      day({ gu: 'દિવસ 2 – નાગેશ્વર અને રુક્મિણી મંદિર', en: 'Day 2 – Nageshwar & Rukmini Temple' }, ['nageshwar-jyotirlinga', 'rukmini-temple']),
      day({ gu: 'દિવસ 3 – જામનગર મરીન નેશનલ પાર્ક', en: 'Day 3 – Marine National Park, Jamnagar' }, ['marine-national-park'], {
        notes: [{ gu: 'ટાપુઓમાં પ્રવેશ માટે વન વિભાગની પરવાનગી જરૂરી છે; અધિકૃત માર્ગદર્શકની વ્યવસ્થા અને ફી પહેલાંથી પૂછો. નારડા અને પોશિત્રા જેવા ટાપુઓનો પ્રવેશ ઓટના સમય પર આધારિત છે અને સમય દરરોજ બદલાય છે. મુલાકાતની ખાતરી કર્યા વિના આ દિવસ બુક ન કરો.', en: 'Forest Department permission is required to enter the islands; ask in advance about an authorised guide and fees. Access to islands such as Narada and Poshitra depends on low tide and the schedule changes daily. Do not treat this visit as confirmed until arrangements are verified.' }],
      }),
      day({ gu: 'દિવસ 4 – મોરબી હેરિટેજ', en: 'Day 4 – Morbi Heritage' }, ['morbi-heritage']),
      day({ gu: 'દિવસ 5 – રાજકોટ વોટસન મ્યુઝિયમ', en: 'Day 5 – Watson Museum, Rajkot' }, ['watson-museum']),
    ],
    note: NOT_OFFICIAL,
  },
  {
    slug: 'saurashtra-coast-diu',
    region: { gu: 'સૌરાષ્ટ્ર અને દીવ', en: 'Saurashtra & Diu' },
    title: { gu: 'સૌરાષ્ટ્રનો દરિયાકિનારો અને દીવ એક્સ્ટેન્શન', en: 'Saurashtra Coast & Diu Extension' },
    summary: { gu: 'પોરબંદરથી માધવપુર, ચોરવાડ અને પ્રભાસ પાટણ સુધીનો દરિયાઈ રૂટ; દીવ અલગ કેન્દ્રશાસિત પ્રદેશમાં વૈકલ્પિક એક્સ્ટેન્શન છે.', en: 'A coastal route from Porbandar through Madhavpur, Chorwad and Prabhas Patan, with Diu as an optional extension in a separate Union Territory.' },
    days: 4,
    destinations: ['kirti-mandir', 'madhavpur-ghed', 'chorwad-beach', 'prabhas-patan-museum', 'diu'],
    schedule: [
      day({ gu: 'દિવસ 1 – પોરબંદર કીર્તિ મંદિર', en: 'Day 1 – Kirti Mandir, Porbandar' }, ['kirti-mandir']),
      day({ gu: 'દિવસ 2 – માધવપુર ઘેડ', en: 'Day 2 – Madhavpur Ghed' }, ['madhavpur-ghed']),
      day({ gu: 'દિવસ 3 – ચોરવાડ અને પ્રભાસ પાટણ', en: 'Day 3 – Chorwad & Prabhas Patan' }, ['chorwad-beach', 'prabhas-patan-museum']),
      day({ gu: 'દિવસ 4 – દીવ (વૈકલ્પિક, ગુજરાત બહાર)', en: 'Day 4 – Diu (Optional, outside Gujarat)' }, [['diu', { details: [{ gu: 'દીવ ગુજરાત રાજ્યનો ભાગ નથી; તે કેન્દ્રશાસિત પ્રદેશ છે.', en: 'Diu is not part of Gujarat state; it is a Union Territory.' }] }]]),
    ],
    note: NOT_OFFICIAL,
  },
  {
    slug: 'palitana-sarangpur-pilgrimage',
    region: { gu: 'સૌરાષ્ટ્ર', en: 'Saurashtra' },
    title: { gu: 'પાલિતાણા અને સારંગપુર યાત્રા', en: 'Palitana & Sarangpur Pilgrimage' },
    summary: { gu: 'શત્રુંજય પર્વતની જૈન યાત્રા અને સારંગપુરના સ્વામિનારાયણ મંદિરને જોડતો ધાર્મિક પ્રવાસ.', en: 'A pilgrimage combining Shatrunjaya Hill at Palitana and the Swaminarayan temple at Sarangpur.' },
    days: 2,
    destinations: ['palitana', 'sarangpur-swaminarayan-mandir'],
    schedule: [
      day({ gu: 'દિવસ 1 – પાલિતાણા શત્રુંજય', en: 'Day 1 – Palitana Shatrunjaya' }, ['palitana'], {
        notes: [{ gu: 'ગુજરાત ટુરિઝમ મુજબ મંદિર વિસ્તારનો સમય સવારે 6:30થી સાંજે 6 વાગ્યા સુધી છે અને નવેમ્બરથી ફેબ્રુઆરી મુલાકાત માટે અનુકૂળ છે. ચઢાણના હાલના નિયમો અને પ્રવેશ સૂચનાઓ પહેલાંથી તપાસો.', en: 'Gujarat Tourism lists the temple area hours as 6:30 AM–6 PM and November–February as the best visiting period. Confirm current climb rules and visitor instructions before going.' }],
      }),
      day({ gu: 'દિવસ 2 – સારંગપુર મંદિર', en: 'Day 2 – Sarangpur Temple' }, ['sarangpur-swaminarayan-mandir']),
    ],
    note: NOT_OFFICIAL,
  },
  {
    slug: 'kutch-western-coast',
    region: { gu: 'કચ્છ', en: 'Kutch' },
    title: { gu: 'પશ્ચિમ કચ્છ: માંડવીથી લખપત', en: 'Western Kutch: Mandvi to Lakhpat' },
    summary: { gu: 'માંડવી બીચ અને વિજય વિલાસ પેલેસથી માતાના મઢ, કોટેશ્વર અને લખપત સુધીનો વિસ્તૃત રૂટ.', en: 'An extended western Kutch route from Mandvi Beach and Vijay Vilas Palace to Mata no Madh, Koteshwar and Lakhpat.' },
    days: 4,
    destinations: ['mandvi-beach', 'vijay-vilas-palace', 'mata-no-madh', 'koteshwar-temple', 'lakhpat-fort'],
    schedule: [
      day({ gu: 'દિવસ 1 – માંડવી બીચ અને વિજય વિલાસ પેલેસ', en: 'Day 1 – Mandvi Beach & Vijay Vilas Palace' }, ['mandvi-beach', 'vijay-vilas-palace']),
      day({ gu: 'દિવસ 2 – માતાના મઢ', en: 'Day 2 – Mata no Madh' }, ['mata-no-madh']),
      day({ gu: 'દિવસ 3 – કોટેશ્વર મહાદેવ', en: 'Day 3 – Koteshwar Mahadev' }, ['koteshwar-temple']),
      day({ gu: 'દિવસ 4 – લખપત કિલ્લો', en: 'Day 4 – Lakhpat Fort' }, ['lakhpat-fort'], {
        notes: [{ gu: 'પશ્ચિમ કચ્છના આ વિસ્તારોમાં જાહેર પરિવહન મર્યાદિત હોઈ શકે છે. કોટેશ્વર/નારાયણ સરોવર તરફથી લખપત જવા માટે ખાનગી વાહનની જરૂર પડી શકે; નીકળતાં પહેલાં લાઇવ રૂટ અને વાહન વ્યવસ્થા તપાસો.', en: 'Public transport can be limited in this part of western Kutch. A private vehicle may be needed for the Koteshwar/Narayan Sarovar–Lakhpat leg; check the live route and transport arrangements before setting out.' }],
      }),
    ],
    note: NOT_OFFICIAL,
  },
];

// New destinations are attached to a curated circuit with one small metadata entry.
// We deliberately require a human to choose the circuit/day/position; geography is not guessed.
const destinationSlugs = new Set(destinations.map((d) => d.slug));
const existingPlanSlugs = new Set();
const knownPlanSlugs = new Set(plans.map((p) => p.slug));
const assignedSlugs = Object.keys(TRIP_ROUTE_ASSIGNMENTS);

for (const plan of plans) {
  for (const slug of plan.destinations) {
    if (!destinationSlugs.has(slug)) throw new Error('trip-plans: unknown destination ' + slug + ' in ' + plan.slug);
    if (existingPlanSlugs.has(slug)) throw new Error('trip-plans: destination appears in more than one itinerary: ' + slug);
    existingPlanSlugs.add(slug);
  }
}

for (const slug of assignedSlugs) {
  const assignment = TRIP_ROUTE_ASSIGNMENTS[slug];
  if (!destinationSlugs.has(slug)) throw new Error('trip-plans: route assignment references unknown destination ' + slug);
  if (existingPlanSlugs.has(slug)) throw new Error('trip-plans: remove route assignment for already-planned destination ' + slug);
  if (!knownPlanSlugs.has(assignment.plan)) throw new Error('trip-plans: unknown route plan ' + assignment.plan + ' for ' + slug);
  const targetPlan = plans.find((p) => p.slug === assignment.plan);
  if (!Number.isInteger(assignment.day) || assignment.day < 1 || assignment.day > targetPlan.schedule.length) {
    throw new Error('trip-plans: invalid day for ' + slug + '; choose 1 to ' + targetPlan.schedule.length);
  }
  const targetDay = targetPlan.schedule[assignment.day - 1];
  if (!Number.isInteger(assignment.position) || assignment.position < 1 || assignment.position > targetDay.stops.length + 1) {
    throw new Error('trip-plans: invalid position for ' + slug + ' on day ' + assignment.day);
  }
}

const missingAssignments = destinations.map((d) => d.slug).filter((slug) => !existingPlanSlugs.has(slug) && !Object.prototype.hasOwnProperty.call(TRIP_ROUTE_ASSIGNMENTS, slug));
if (missingAssignments.length) {
  throw new Error('trip-plans: destinations need a route assignment: ' + missingAssignments.join(', ') + '. Add them to src/data/trip-route-assignments.js.');
}

const assignmentPositions = new Set();
for (const slug of assignedSlugs) {
  const assignment = TRIP_ROUTE_ASSIGNMENTS[slug];
  const key = assignment.plan + ':' + assignment.day + ':' + assignment.position;
  if (assignmentPositions.has(key)) throw new Error('trip-plans: duplicate route position ' + key);
  assignmentPositions.add(key);
}

const plansWithAssignments = plans.map((plan) => {
  const additions = assignedSlugs.filter((slug) => TRIP_ROUTE_ASSIGNMENTS[slug].plan === plan.slug);
  if (!additions.length) return plan;
  const schedule = plan.schedule.map((scheduledDay, dayIndex) => {
    const dayAdditions = additions
      .filter((slug) => TRIP_ROUTE_ASSIGNMENTS[slug].day === dayIndex + 1)
      .sort((a, b) => TRIP_ROUTE_ASSIGNMENTS[a].position - TRIP_ROUTE_ASSIGNMENTS[b].position);
    if (!dayAdditions.length) return scheduledDay;
    const stops = [...scheduledDay.stops];
    dayAdditions.forEach((slug) => {
      const position = TRIP_ROUTE_ASSIGNMENTS[slug].position - 1;
      stops.splice(position, 0, stop(slug));
    });
    const route = stops.map((s) => s.query);
    return { ...scheduledDay, stops, route, routeUrl: circuitRoute(route) };
  });
  const itineraryDestinations = schedule.flatMap((scheduledDay) => scheduledDay.stops.map((s) => s.destination));
  return { ...plan, schedule, destinations: itineraryDestinations };
});

const plannedCounts = new Map();
plansWithAssignments.forEach((plan) => plan.destinations.forEach((slug) => plannedCounts.set(slug, (plannedCounts.get(slug) || 0) + 1)));
const invalidCoverage = destinations.map((d) => d.slug).filter((slug) => plannedCounts.get(slug) !== 1);
if (invalidCoverage.length) throw new Error('trip-plans: every destination must appear exactly once; invalid: ' + invalidCoverage.join(', '));
const unrecognisedPlanDestinations = [...plannedCounts.keys()].filter((slug) => !destinationSlugs.has(slug));
if (unrecognisedPlanDestinations.length) throw new Error('trip-plans: itinerary contains unknown destinations: ' + unrecognisedPlanDestinations.join(', '));

// Route fields used by the "open route in Google Maps" button: the places in suggested order.
export const tripPlans = plansWithAssignments.map((p) => {
  const qs = p.destinations.map((s) => D(s).mapsQuery);
  return { ...p, mapsDestination: qs[qs.length - 1], mapsWaypoints: qs.slice(0, -1) };
});

export const getTripPlan = (slug) => tripPlans.find((p) => p.slug === slug);
