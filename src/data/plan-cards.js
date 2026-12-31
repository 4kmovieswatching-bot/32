// Trip Plans page: compact regional route cards covering all 61 destination pages. Only the suggested ORDER of places is shown.
// Warnings and the Gir permit price come from official pages already used elsewhere on this site
// (Gir forest department, Gujarat Tourism, Incredible India). Nothing else is added here.
import { getTripPlan } from './trip-plans';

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
  gu: 'ગીર જીપ સફારી પરમિટ: ₹800 (સોમ–શુક્ર) / ₹1,000 (શનિ, રવિ, તહેવાર) વાહન દીઠ.',
  en: 'Gir jeep safari permit: ₹800 (Mon–Fri) / ₹1,000 (Sat, Sun, festivals) per vehicle.',
};
const SOU_WARN = { gu: 'સ્ટેચ્યુ ઓફ યુનિટી સોમવારે બંધ.', en: 'Statue of Unity is closed on Mondays.' };

// r = route label (gu/en) shown with arrows; stops = destination slugs (also used for Map and My Trip).
const P = (id, region, gu, en, stops, extra = {}) => ({ id, region, route: { gu, en }, stops, ...extra });

export const planCards = [
  // South Gujarat (8)
  P('saputara-weekend', 'south', ['સાપુતારા', 'ગીરા ધોધ', 'પદમ ડુંગરી'], ['Saputara', 'Gira Waterfall', 'Padam Dungri'], ['saputara', 'gira-waterfall', 'padam-dungri-eco-tourism'], { detail: 'saputara-weekend' }),
  P('dang-circuit', 'south', ['ડાંગ', 'વઘઈ', 'ગીરા', 'ગિરમાળ', 'મહાલ', 'પૂર્ણા', 'સાપુતારા'], ['Dang', 'Waghai', 'Gira', 'Girmal', 'Mahal', 'Purna', 'Saputara'], ['dang-region', 'waghai-botanical-garden', 'gira-waterfall', 'girmal-waterfall', 'mahal-eco-campsite', 'purna-wildlife-sanctuary', 'saputara'], { detail: 'dang-circuit' }),
  P('waghai-vansda', 'south', ['ઉનાઈ', 'વાંસદા નેશનલ પાર્ક', 'વઘઈ'], ['Unai', 'Vansda National Park', 'Waghai'], ['unai-hot-springs', 'vansda-national-park', 'waghai-botanical-garden']),
  P('saputara-padam-unai', 'south', ['સાપુતારા', 'પદમ ડુંગરી', 'ઉનાઈ'], ['Saputara', 'Padam Dungri', 'Unai'], ['saputara', 'padam-dungri-eco-tourism', 'unai-hot-springs']),
  P('ukai-songadh', 'south', ['ઉકાઈ ડેમ', 'સોનગઢ કિલ્લો'], ['Ukai Dam', 'Songadh Fort'], ['ukai-dam', 'songadh-fort']),
  P('surat-dumas', 'south', ['સુરત', 'ડુમસ બીચ'], ['Surat', 'Dumas Beach'], ['surat-city', 'dumas-beach']),
  P('saputara-surat', 'south', ['સુરત', 'સાપુતારા'], ['Surat', 'Saputara'], ['surat-city', 'saputara']),
  P('tithal-wilson-hills', 'south', ['તિથલ બીચ', 'પારનેરા ટેકરી', 'વિલ્સન હિલ્સ'], ['Tithal Beach', 'Parnera Hill', 'Wilson Hills'], ['tithal-beach', 'parnera-hill', 'wilson-hills']),
  // Central Gujarat (4)
  P('statue-of-unity-champaner', 'central', ['વડોદરા', 'ચાંપાનેર-પાવાગઢ', 'સ્ટેચ્યુ ઓફ યુનિટી'], ['Vadodara', 'Champaner-Pavagadh', 'Statue of Unity'], ['vadodara', 'champaner-pavagadh', 'statue-of-unity'], { detail: 'statue-of-unity-champaner', warn: SOU_WARN }),
  P('narmada-heritage', 'central', ['કબીરવડ', 'સ્ટેચ્યુ ઓફ યુનિટી', 'ઝરવાણી ધોધ', 'શૂલપાણેશ્વર'], ['Kabirvad', 'Statue of Unity', 'Zarwani Waterfall', 'Shoolpaneshwar'], ['kabirvad', 'statue-of-unity', 'zarwani-waterfall', 'shoolpaneshwar-sanctuary'], { detail: 'narmada-eco-circuit', warn: SOU_WARN }),
  P('ahmedabad-lothal', 'central', ['અમદાવાદ', 'લોથલ'], ['Ahmedabad', 'Lothal'], ['ahmedabad', 'lothal']),
  P('anand-dakor', 'central', ['આણંદ', 'ડાકોર'], ['Anand', 'Dakor'], ['amul-dairy-museum', 'dakor-ranchhodraiji-temple']),
  // North Gujarat (4)
  P('north-gujarat-heritage', 'north', ['અડાલજ', 'રાણકી વાવ', 'મોઢેરા'], ['Adalaj', 'Rani ki Vav', 'Modhera'], ['adalaj-ni-vav', 'rani-ki-vav', 'modhera-sun-temple'], { detail: 'north-gujarat-heritage' }),
  P('balaram-ambaji-nature', 'north', ['બાલારામ અંબાજી અભયારણ્ય'], ['Balaram Ambaji Sanctuary'], ['balaram-ambaji-wildlife-sanctuary'], { detail: 'balaram-ambaji-nature' }),
  P('shamlaji-polo-forest', 'north', ['શામળાજી મંદિર', 'પોળો ફોરેસ્ટ'], ['Shamlaji Temple', 'Polo Forest'], ['shamlaji-temple', 'polo-forest'], { detail: 'shamlaji-polo-forest' }),
  P('ratanmahal-sanctuary', 'north', ['રતનમહાલ અભયારણ્ય'], ['Ratanmahal Sanctuary'], ['ratanmahal-sloth-bear-sanctuary'], { detail: 'ratanmahal-sanctuary' }),
  // Saurashtra (11)
  P('saurashtra-darshan', 'saurashtra', ['દ્વારકા', 'સોમનાથ', 'ગીર', 'જૂનાગઢ'], ['Dwarka', 'Somnath', 'Gir', 'Junagadh'], ['dwarka', 'somnath', 'gir-national-park', 'junagadh-girnar'], { detail: 'saurashtra-somnath-gir-dwarka', warn: GIR_WARN, price: GIR_PRICE }),
  P('dwarka-temple-circuit', 'saurashtra', ['દ્વારકા', 'રુક્મિણી', 'નાગેશ્વર', 'બેટ દ્વારકા'], ['Dwarka', 'Rukmini', 'Nageshwar', 'Bet Dwarka'], ['dwarka', 'rukmini-temple', 'nageshwar-jyotirlinga', 'bet-dwarka'], { detail: 'dwarka-temple-circuit' }),
  P('marine-national-park-jamnagar', 'saurashtra', ['જામનગર મરીન નેશનલ પાર્ક'], ['Jamnagar Marine National Park'], ['marine-national-park'], { detail: 'marine-national-park-jamnagar' }),
  P('palitana-shatrunjaya', 'saurashtra', ['પાલિતાણા શત્રુંજય'], ['Palitana Shatrunjaya'], ['palitana'], { detail: 'palitana-shatrunjaya' }),
  P('sarangpur-temple', 'saurashtra', ['સારંગપુર મંદિર'], ['Sarangpur Temple'], ['sarangpur-swaminarayan-mandir'], { detail: 'sarangpur-temple' }),
  P('diu-gir-somnath', 'saurashtra', ['દીવ', 'ગીર', 'સોમનાથ'], ['Diu', 'Gir', 'Somnath'], ['diu', 'gir-national-park', 'somnath'], { warn: GIR_WARN, price: GIR_PRICE }),
  P('junagadh-gir', 'saurashtra', ['જૂનાગઢ', 'ગીર'], ['Junagadh', 'Gir'], ['junagadh-girnar', 'gir-national-park'], { warn: GIR_WARN, price: GIR_PRICE }),
  P('somnath-area', 'saurashtra', ['પ્રભાસ પાટણ મ્યુઝિયમ', 'સોમનાથ', 'ચોરવાડ'], ['Prabhas Patan Museum', 'Somnath', 'Chorwad'], ['prabhas-patan-museum', 'somnath', 'chorwad-beach'], { warn: { gu: 'ચોરવાડ બીચ દરિયામાં તરવા માટે સલામત નથી.', en: 'Chorwad Beach is unsafe for swimming.' } }),
  P('somnath-madhavpur', 'saurashtra', ['પોરબંદર', 'માધવપુર', 'સોમનાથ'], ['Porbandar', 'Madhavpur', 'Somnath'], ['kirti-mandir', 'madhavpur-ghed', 'somnath']),
  P('rajkot-morbi-little-rann', 'saurashtra', ['રાજકોટ', 'મોરબી', 'નાનું રણ'], ['Rajkot', 'Morbi', 'Little Rann'], ['watson-museum', 'morbi-heritage', 'little-rann-wild-ass-sanctuary'], { warn: { gu: 'નાનું રણ અભયારણ્ય ફક્ત 16 ઓક્ટોબરથી 15 જૂન સુધી ખુલ્લું.', en: 'Little Rann sanctuary is open only 16 October–15 June.' } }),
  P('ambardi-somnath', 'saurashtra', ['આંબરડી સફારી પાર્ક', 'સોમનાથ'], ['Ambardi Safari Park', 'Somnath'], ['ambardi-safari-park', 'somnath'], { warn: { gu: 'આંબરડી સફારી પાર્ક દર મંગળવારે બંધ.', en: 'Ambardi Safari Park is closed every Tuesday.' } }),
  // Kutch (2)
  P('kutch-dholavira', 'kutch', ['ગ્રેટ રણ', 'ધોળાવીરા', 'નારાયણ સરોવર'], ['Great Rann', 'Dholavira', 'Narayan Sarovar'], ['rann-of-kutch', 'dholavira', 'narayan-sarovar'], { detail: 'kutch-rann-dholavira' }),
  P('kutch-west-circuit', 'kutch', ['માંડવી', 'વિજય વિલાસ', 'માતાનો મઢ', 'લખપત', 'કોટેશ્વર'], ['Mandvi', 'Vijay Vilas', 'Mata no Madh', 'Lakhpat', 'Koteshwar'], ['mandvi-beach', 'vijay-vilas-palace', 'mata-no-madh', 'lakhpat-fort', 'koteshwar-temple'], { detail: 'kutch-west-circuit' }),
];

// Check at build time: a detail page named here must exist.
planCards.forEach((c) => {
  if (c.detail && !getTripPlan(c.detail)) throw new Error('plan-cards: missing detail plan ' + c.detail);
});
