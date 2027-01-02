// Trip Plans page: regional route cards covering all 61 destination pages. Only the suggested ORDER of places is shown.
// Seasonal warnings are based on official pages; verify live permits, fees and access before travel.
import { getTripPlan } from './trip-plans';
import { destinations } from './destinations';

export const PLAN_REGIONS = [
  { id: 'south', label: { gu: 'દક્ષિણ ગુજરાત', en: 'South' } },
  { id: 'central', label: { gu: 'મધ્ય ગુજરાત', en: 'Central' } },
  { id: 'north', label: { gu: 'ઉત્તર ગુજરાત', en: 'North' } },
  { id: 'saurashtra', label: { gu: 'સૌરાષ્ટ્ર', en: 'Saurashtra' } },
  { id: 'kutch', label: { gu: 'કચ્છ', en: 'Kutch' } },
];

const GIR_WARN = {
  gu: 'ગીર જંગલ સફારી 16 જૂનથી 15 ઓક્ટોબર બંધ; દેવળિયા સફારી પાર્ક દર બુધવારે બંધ.',
  en: 'Gir jungle safari is closed 16 June–15 October; Devalia Safari Park is closed every Wednesday.',
};
const GIR_PRICE = {
  gu: 'ગીર સફારીનું ઇ-પરમિટ સત્તાવાર girlion.gujarat.gov.in પરથી બુક કરો. ગાઇડ અને વાહનનો ખર્ચ અલગ છે; હાલના દર બુકિંગ પહેલાં તપાસો.',
  en: 'Book the Gir Safari e-permit through the official girlion.gujarat.gov.in portal. Guide and vehicle charges are separate; check current rates before booking.',
};
const SOU_WARN = { gu: 'સ્ટેચ્યુ ઓફ યુનિટી સોમવારે બંધ.', en: 'Statue of Unity is closed on Mondays.' };

// r = route label (gu/en) shown with arrows; stops = destination slugs (also used for Map and Custom Trip Builder).
const P = (id, region, gu, en, stops, extra = {}) => ({ id, region, route: { gu, en }, stops, ...extra });

const basePlanCards = [
  // South Gujarat (9)
  P('saputara-weekend', 'south', ['સાપુતારા', 'ગીરા ધોધ', 'પદમ ડુંગરી'], ['Saputara', 'Gira Waterfall', 'Padam Dungri'], ['saputara', 'gira-waterfall', 'padam-dungri-eco-tourism'], { detail: 'saputara-weekend' }),
  P('dang-circuit', 'south', ['વઘઈ', 'ગીરા', 'ગિરમાળ', 'મહાલ', 'પૂર્ણા', 'સાપુતારા'], ['Waghai', 'Gira', 'Girmal', 'Mahal', 'Purna', 'Saputara'], ['waghai-botanical-garden', 'gira-waterfall', 'girmal-waterfall', 'mahal-eco-campsite', 'purna-wildlife-sanctuary', 'saputara']),
  P('waghai-vansda', 'south', ['વઘઈ', 'વાંસદા નેશનલ પાર્ક'], ['Waghai', 'Vansda National Park'], ['waghai-botanical-garden', 'vansda-national-park']),
  P('saputara-padam-unai', 'south', ['સાપુતારા', 'પદમ ડુંગરી', 'ઉનાઈ'], ['Saputara', 'Padam Dungri', 'Unai'], ['saputara', 'padam-dungri-eco-tourism', 'unai-hot-springs']),
  P('ukai-songadh', 'south', ['ઉકાઈ ડેમ', 'સોનગઢ કિલ્લો'], ['Ukai Dam', 'Songadh Fort'], ['ukai-dam', 'songadh-fort']),
  P('surat-dumas', 'south', ['સુરત', 'ડુમસ બીચ'], ['Surat', 'Dumas Beach'], ['surat-city', 'dumas-beach']),
  P('saputara-surat', 'south', ['સુરત', 'સાપુતારા'], ['Surat', 'Saputara'], ['surat-city', 'saputara']),
  P('tithal-wilson-hills', 'south', ['તિથલ બીચ', 'પદમ ડુંગરી', 'પૂર્ણા', 'વિલ્સન હિલ્સ'], ['Tithal Beach', 'Padam Dungri', 'Purna', 'Wilson Hills'], ['tithal-beach', 'padam-dungri-eco-tourism', 'purna-wildlife-sanctuary', 'wilson-hills']),
  P('valsad-tithal-parnera', 'south', ['તિથલ બીચ', 'પારનેરા ટેકરી'], ['Tithal Beach', 'Parnera Hill'], ['tithal-beach', 'parnera-hill']),
  // Central Gujarat (4)
  P('statue-of-unity-champaner', 'central', ['વડોદરા', 'ચાંપાનેર-પાવાગઢ', 'સ્ટેચ્યુ ઓફ યુનિટી'], ['Vadodara', 'Champaner-Pavagadh', 'Statue of Unity'], ['vadodara', 'champaner-pavagadh', 'statue-of-unity'], { detail: 'statue-of-unity-champaner', warn: SOU_WARN }),
  P('narmada-heritage', 'central', ['કબીરવડ', 'સ્ટેચ્યુ ઓફ યુનિટી'], ['Kabirvad', 'Statue of Unity'], ['kabirvad', 'statue-of-unity'], { warn: SOU_WARN }),
  P('anand-dakor', 'central', ['આણંદ', 'ડાકોર'], ['Anand', 'Dakor'], ['amul-dairy-museum', 'dakor-ranchhodraiji-temple']),
  // North Gujarat (1)
  P('north-gujarat-heritage', 'north', ['અડાલજ', 'રાણકી વાવ', 'મોઢેરા'], ['Adalaj', 'Rani ki Vav', 'Modhera'], ['adalaj-ni-vav', 'rani-ki-vav', 'modhera-sun-temple'], { detail: 'north-gujarat-heritage' }),
  // Saurashtra (7)
  P('saurashtra-darshan', 'saurashtra', ['દ્વારકા', 'સોમનાથ', 'ગીર', 'આંબરડી', 'જૂનાગઢ'], ['Dwarka', 'Somnath', 'Gir', 'Ambardi', 'Junagadh'], ['dwarka', 'somnath', 'gir-national-park', 'ambardi-safari-park', 'junagadh-girnar'], { detail: 'saurashtra-somnath-gir-dwarka', warn: GIR_WARN, price: GIR_PRICE }),
  P('diu-gir-somnath', 'saurashtra', ['દીવ', 'ગીર', 'સોમનાથ'], ['Diu', 'Gir', 'Somnath'], ['diu', 'gir-national-park', 'somnath'], { warn: GIR_WARN, price: GIR_PRICE }),
  P('junagadh-gir', 'saurashtra', ['જૂનાગઢ', 'ગીર'], ['Junagadh', 'Gir'], ['junagadh-girnar', 'gir-national-park'], { warn: GIR_WARN, price: GIR_PRICE }),
  P('somnath-area', 'saurashtra', ['પ્રભાસ પાટણ મ્યુઝિયમ', 'સોમનાથ', 'ચોરવાડ'], ['Prabhas Patan Museum', 'Somnath', 'Chorwad'], ['prabhas-patan-museum', 'somnath', 'chorwad-beach'], { warn: { gu: 'ચોરવાડ બીચ દરિયામાં તરવા માટે સલામત નથી.', en: 'Chorwad Beach is unsafe for swimming.' } }),
  P('somnath-madhavpur', 'saurashtra', ['પોરબંદર', 'માધવપુર', 'સોમનાથ'], ['Porbandar', 'Madhavpur', 'Somnath'], ['kirti-mandir', 'madhavpur-ghed', 'somnath']),
  P('rajkot-morbi-little-rann', 'saurashtra', ['રાજકોટ', 'મોરબી', 'નાનું રણ'], ['Rajkot', 'Morbi', 'Little Rann'], ['watson-museum', 'morbi-heritage', 'little-rann-wild-ass-sanctuary'], { warn: { gu: 'નાનું રણ અભયારણ્ય ફક્ત 16 ઓક્ટોબરથી 15 જૂન સુધી ખુલ્લું.', en: 'Little Rann sanctuary is open only 16 October–15 June.' } }),
  P('ambardi-somnath', 'saurashtra', ['આંબરડી સફારી પાર્ક', 'સોમનાથ'], ['Ambardi Safari Park', 'Somnath'], ['ambardi-safari-park', 'somnath'], { warn: { gu: 'આંબરડી સફારી પાર્ક દર મંગળવારે બંધ.', en: 'Ambardi Safari Park is closed every Tuesday.' } }),
  // Kutch (1)
  P('kutch-dholavira', 'kutch', ['ગ્રેટ રણ', 'ધોળાવીરા', 'નારાયણ સરોવર'], ['Great Rann', 'Dholavira', 'Narayan Sarovar'], ['rann-of-kutch', 'dholavira', 'narayan-sarovar'], { detail: 'kutch-rann-dholavira' }),

  // Added regional circuits: detail pages cover the remaining destination pages.
  P('surat-city-coast', 'south', ['સુરત શહેર', 'ડુમસ બીચ'], ['Surat City', 'Dumas Beach'], ['surat-city', 'dumas-beach'], { detail: 'surat-city-coast' }),
  P('valsad-coast-hills', 'south', ['તિથલ બીચ', 'પરનેરા હિલ', 'વિલ્સન હિલ્સ'], ['Tithal Beach', 'Parnera Hill', 'Wilson Hills'], ['tithal-beach', 'parnera-hill', 'wilson-hills'], { detail: 'valsad-coast-hills' }),
  P('navsari-vansda-unai', 'south', ['વાંસદા નેશનલ પાર્ક', 'ઉનાઈ'], ['Vansda National Park', 'Unai Hot Springs'], ['vansda-national-park', 'unai-hot-springs'], { detail: 'navsari-vansda-unai' }),
  P('dang-wilderness', 'south', ['ડાંગ', 'વઘઈ', 'ગિરમાળ', 'પૂર્ણા', 'મહાલ'], ['Dang', 'Waghai', 'Girmal', 'Purna', 'Mahal'], ['dang-region', 'waghai-botanical-garden', 'girmal-waterfall', 'purna-wildlife-sanctuary', 'mahal-eco-campsite'], { detail: 'dang-wilderness' }),
  P('tapi-heritage', 'south', ['સોનગઢ કિલ્લો', 'ઉકાઈ ડેમ'], ['Songadh Fort', 'Ukai Dam'], ['songadh-fort', 'ukai-dam'], { detail: 'tapi-heritage' }),
  P('bharuch-narmada-nature', 'central', ['કબીરવડ', 'ઝરવાણી ધોધ', 'શૂલપાણેશ્વર'], ['Kabirvad', 'Zarwani Waterfall', 'Shoolpaneshwar'], ['kabirvad', 'zarwani-waterfall', 'shoolpaneshwar-sanctuary'], { detail: 'bharuch-narmada-nature' }),
  P('ahmedabad-lothal', 'central', ['અમદાવાદ', 'લોથલ'], ['Ahmedabad', 'Lothal'], ['ahmedabad', 'lothal'], { detail: 'ahmedabad-lothal' }),
  P('central-gujarat-culture', 'central', ['અમૂલ ડેરી', 'ડાકોર', 'રતનમહાલ'], ['Amul Dairy', 'Dakor', 'Ratanmahal'], ['amul-dairy-museum', 'dakor-ranchhodraiji-temple', 'ratanmahal-sloth-bear-sanctuary'], { detail: 'central-gujarat-culture' }),
  P('north-gujarat-forests', 'north', ['બાલારામ-અંબાજી', 'શામળાજી', 'પોલો ફોરેસ્ટ'], ['Balaram-Ambaji', 'Shamlaji', 'Polo Forest'], ['balaram-ambaji-wildlife-sanctuary', 'shamlaji-temple', 'polo-forest'], { detail: 'north-gujarat-forests' }),
  P('little-rann-wild-ass', 'north', ['લિટલ રણ જંગલી ગધેડા અભયારણ્ય'], ['Little Rann Wild Ass Sanctuary'], ['little-rann-wild-ass-sanctuary'], { detail: 'little-rann-wild-ass' }),
  P('dwarka-jamnagar-rajkot', 'saurashtra', ['બેટ દ્વારકા', 'નાગેશ્વર', 'રુક્મિણી', 'મરીન પાર્ક', 'મોરબી', 'રાજકોટ'], ['Bet Dwarka', 'Nageshwar', 'Rukmini', 'Marine Park', 'Morbi', 'Rajkot'], ['bet-dwarka', 'nageshwar-jyotirlinga', 'rukmini-temple', 'marine-national-park', 'morbi-heritage', 'watson-museum'], { detail: 'dwarka-jamnagar-rajkot' }),
  P('saurashtra-coast-diu', 'saurashtra', ['પોરબંદર', 'માધવપુર', 'ચોરવાડ', 'પ્રભાસ પાટણ', 'દીવ', 'આંબરડી'], ['Porbandar', 'Madhavpur', 'Chorwad', 'Prabhas Patan', 'Diu', 'Ambardi'], ['kirti-mandir', 'madhavpur-ghed', 'chorwad-beach', 'prabhas-patan-museum', 'diu', 'ambardi-safari-park'], { detail: 'saurashtra-coast-diu' }),
  P('palitana-sarangpur-pilgrimage', 'saurashtra', ['પાલિતાણા', 'સારંગપુર'], ['Palitana', 'Sarangpur'], ['palitana', 'sarangpur-swaminarayan-mandir'], { detail: 'palitana-sarangpur-pilgrimage' }),
  P('kutch-western-coast', 'kutch', ['માંડવી', 'વિજય વિલાસ', 'માતાના મઢ', 'કોટેશ્વર', 'લખપત'], ['Mandvi', 'Vijay Vilas', 'Mata no Madh', 'Koteshwar', 'Lakhpat'], ['mandvi-beach', 'vijay-vilas-palace', 'mata-no-madh', 'koteshwar-temple', 'lakhpat-fort'], { detail: 'kutch-western-coast' }),
];

// For cards linked to a detailed itinerary, derive stops and bilingual labels from the
// itinerary data. New assigned destinations therefore appear in both places automatically.
const destinationBySlug = new Map(destinations.map((d) => [d.slug, d]));
export const planCards = basePlanCards.map((card) => {
  if (!card.detail) return card;
  const detailPlan = getTripPlan(card.detail);
  if (!detailPlan) return card;
  const names = detailPlan.destinations.map((slug) => destinationBySlug.get(slug));
  return {
    ...card,
    stops: detailPlan.destinations,
    route: {
      gu: names.map((destination) => destination.name.gu),
      en: names.map((destination) => destination.name.en),
    },
  };
});

// Validate every route card at build time so broken cards cannot silently lose stops.
const knownRegions = new Set(PLAN_REGIONS.map((region) => region.id));
const seenCardIds = new Set();
planCards.forEach((c) => {
  if (seenCardIds.has(c.id)) throw new Error('plan-cards: duplicate card id ' + c.id);
  seenCardIds.add(c.id);

  if (!knownRegions.has(c.region)) throw new Error('plan-cards: unknown region ' + c.region + ' on ' + c.id);
  if (!Array.isArray(c.stops) || c.stops.length === 0) throw new Error('plan-cards: route has no stops: ' + c.id);

  const unknownStops = c.stops.filter((slug) => !destinationBySlug.has(slug));
  if (unknownStops.length) throw new Error('plan-cards: unknown destination(s) on ' + c.id + ': ' + unknownStops.join(', '));

  for (const language of ['gu', 'en']) {
    if (!Array.isArray(c.route?.[language]) || c.route[language].length !== c.stops.length) {
      throw new Error('plan-cards: ' + language + ' route labels do not match stops on ' + c.id);
    }
  }

  if (c.detail && !getTripPlan(c.detail)) throw new Error('plan-cards: missing detail plan ' + c.detail);
});
