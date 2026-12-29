export const CITY_META = {
  slug: 'kalol',
  nameEn: 'Kalol',
  nameGu: 'કલોલ',
  mapsQuerySuffix: 'Kalol Gandhinagar Gujarat India',
  brandHeader: 'KALOL EXPLORER – GUJARAT TRAVEL ASSISTANT',
  art: 'kalol',
};

const pendingEn = 'Verification Pending (confirm locally)';
const pendingGu = 'ચકાસણી બાકી (સ્થળ પર ખાતરી કરો)';

const RAW_DAY_STOPS = {
  '1': [
    {
      id: 'kalol-city-exploration',
      day: 1,
      stopNumber: 1,
      name: 'Kalol City & Local Garden',
      nameGu: 'કલોલ શહેર અને સ્થાનિક બગીચો',
      category: 'City & Leisure',
      categoryGu: 'શહેર અને આરામ',
      distanceFromPrev: 'Starting Point (Kalol)',
      approxDuration: pendingEn,
      ticketPrice: pendingEn,
      ticketPriceGu: pendingGu,
      openingHours: pendingEn,
      openingHoursGu: pendingGu,
      notes: 'Explore Kalol city. Confirm the exact garden, public access and timings locally before visiting.',
      notesGu: 'કલોલ શહેરની મુલાકાત લો. બગીચાનું ચોક્કસ નામ, પ્રવેશ અને સમય સ્થળ પર ચકાસો.',
      mapQuery: 'Kalol, Gandhinagar District, Gujarat',
      image: '',
    },
    {
      id: 'kalol-local-market',
      day: 1,
      stopNumber: 2,
      name: 'Kalol Main Market & Local Food',
      nameGu: 'કલોલ મુખ્ય બજાર અને સ્થાનિક ભોજન',
      category: 'Market & Food',
      categoryGu: 'બજાર અને ભોજન',
      distanceFromPrev: pendingEn,
      approxDuration: pendingEn,
      ticketPrice: 'Pay as you order (not an entry fee)',
      ticketPriceGu: 'ઓર્ડર મુજબ (પ્રવેશ ફી નથી)',
      openingHours: pendingEn,
      openingHoursGu: pendingGu,
      notes: 'Explore local shops, daily shopping and snacks. Individual shop names and hours require local verification.',
      notesGu: 'સ્થાનિક દુકાનો, ખરીદી અને નાસ્તો. દુકાનોના નામ અને સમય સ્થળ પર ચકાસો.',
      mapQuery: 'Kalol Main Market, Kalol, Gujarat',
      image: '',
      isFoodStop: true,
    },
  ],
  '2': [
    {
      id: 'adalaj-stepwell',
      day: 2,
      stopNumber: 1,
      name: 'Adalaj Stepwell (Rudabai ni Vav)',
      nameGu: 'અડાલજની વાવ (રુદાબાઈની વાવ)',
      category: 'Heritage & Architecture',
      categoryGu: 'વારસો અને સ્થાપત્ય',
      distanceFromPrev: 'Drive from Kalol (verify live route)',
      approxDuration: 'Allow time for monument visit; exact duration varies',
      ticketPrice: 'Verification Pending: Gujarat Tourism brochures differ. One lists Indian entry free / foreign entry ₹300; another says entry free. Current ASI ticket rates are not confirmed.',
      ticketPriceGu: 'ચકાસણી બાકી: ગુજરાત ટુરિઝમના બ્રોશરમાં તફાવત છે. એકમાં ભારતીય પ્રવેશ મફત / વિદેશી ₹300, બીજામાં પ્રવેશ મફત દર્શાવ્યું છે. ASIના હાલના ટિકિટ દર પુષ્ટિ થયેલા નથી.',
      openingHours: 'Published schedules differ: Gujarat Tourism Explore Ahmedabad brochure lists 8:30 AM–5:30 PM; another Gujarat Tourism archaeological brochure lists 9:00 AM–6:00 PM. The current Gujarat Tourism place page does not publish hours; confirm current ASI gate hours.',
      openingHoursGu: 'પ્રકાશિત સમય અલગ છે: ગુજરાત ટુરિઝમ Explore Ahmedabad બ્રોશર સવારે 8:30–સાંજે 5:30 દર્શાવે છે; બીજા ગુજરાત ટુરિઝમ પુરાતત્ત્વ બ્રોશરમાં સવારે 9:00–સાંજે 6:00 છે. હાલના ગુજરાત ટુરિઝમ સ્થળ પેજ પર સમય નથી; ASI ગેટનો વર્તમાન સમય ખાતરી કરો.',
      notes: 'Gujarat Tourism brochures differ on the schedule and admission: one lists Indian entry free / foreign entry ₹300, while another says entry free. Current ASI ticketing is not confirmed; verify the gate price and schedule.',
      notesGu: 'ગુજરાત ટુરિઝમના બ્રોશરમાં સમય અને પ્રવેશ ફી અંગે તફાવત છે: એકમાં ભારતીય પ્રવેશ મફત / વિદેશી પ્રવેશ ₹300 છે, જ્યારે બીજામાં પ્રવેશ મફત લખ્યું છે. ASIની હાલની ટિકિટ ફી પુષ્ટિ થયેલી નથી; ગેટ પર ફી અને સમય ખાતરી કરો.',
      sourceUrlExploreBrochure: 'https://www.gujarattourism.com/content/dam/gujrattourism/images/ebroucher/Explore_Ahmedabad_n_Gandhinagar_Brochure.pdf#page=12',
      sourceUrlGujaratTourism: 'https://gujarattourism.com/central-zone/gandhinagar/adalaj-ni-vav.html',
      sourceUrlExploreBrochure: 'https://www.gujarattourism.com/content/dam/gujrattourism/images/ebroucher/Explore_Ahmedabad_n_Gandhinagar_Brochure.pdf#page=12',
      sourceUrlArchaeologyBrochure: 'https://www.gujarattourism.com/content/dam/gujrattourism/images/articles/archeological_3.pdf#page=4',
      mapQuery: 'Adalaj Stepwell, Adalaj, Gujarat',
      image: '',
    },
    {
      id: 'trimandir-adalaj',
      day: 2,
      stopNumber: 2,
      name: 'Trimandir, Adalaj',
      nameGu: 'ત્રિમંદિર, અડાલજ',
      category: 'Spiritual & Architecture',
      categoryGu: 'ધાર્મિક અને સ્થાપત્ય',
      distanceFromPrev: pendingEn,
      approxDuration: pendingEn,
      ticketPrice: pendingEn,
      ticketPriceGu: pendingGu,
      openingHours: pendingEn,
      openingHoursGu: pendingGu,
      notes: 'Visit the temple complex respectfully. Check current darshan timings and visitor guidelines.',
      notesGu: 'મંદિર પરિસરની શિસ્ત જાળવી મુલાકાત લો. દર્શન સમય અને નિયમો ચકાસો.',
      mapQuery: 'Trimandir Adalaj, Gujarat',
      image: '',
    },
  ],
  '3': [
    {
      id: 'akshardham-gandhinagar',
      day: 3,
      stopNumber: 1,
      name: 'Akshardham Temple, Gandhinagar',
      nameGu: 'અક્ષરધામ મંદિર, ગાંધીનગર',
      category: 'Temple & Culture',
      categoryGu: 'મંદિર અને સંસ્કૃતિ',
      distanceFromPrev: 'Separate excursion from Kalol',
      approxDuration: pendingEn,
      ticketPrice: pendingEn,
      ticketPriceGu: pendingGu,
      openingHours: 'Verify official visitor schedule',
      openingHoursGu: 'સત્તાવાર મુલાકાત સમય ચકાસો',
      notes: 'Check official opening days, exhibitions, security rules and photography restrictions.',
      notesGu: 'ખુલ્લા દિવસો, પ્રદર્શન, સુરક્ષા નિયમો અને ફોટોગ્રાફી નિયમો ચકાસો.',
      mapQuery: 'Akshardham Temple Gandhinagar Gujarat',
      image: '',
    },
    {
      id: 'dandi-kutir',
      day: 3,
      stopNumber: 2,
      name: 'Dandi Kutir Museum',
      nameGu: 'દાંડી કુટીર મ્યુઝિયમ',
      category: 'History & Museum',
      categoryGu: 'ઇતિહાસ અને મ્યુઝિયમ',
      distanceFromPrev: pendingEn,
      approxDuration: pendingEn,
      ticketPrice: pendingEn,
      ticketPriceGu: pendingGu,
      openingHours: pendingEn,
      openingHoursGu: pendingGu,
      notes: "Museum dedicated to Mahatma Gandhi's life and the freedom movement. Confirm current museum schedule.",
      notesGu: 'મહાત્મા ગાંધીના જીવન અને સ્વાતંત્ર્ય ચળવળને સમર્પિત મ્યુઝિયમ. હાલનો સમય ચકાસો.',
      mapQuery: 'Dandi Kutir Museum Gandhinagar Gujarat',
      image: '',
    },
  ],
};

const RAW_OPTIONAL_ATTRACTIONS = [
  {
    id: 'thol-bird-sanctuary',
    day: 0,
    isOptional: true,
    name: 'Thol Bird Sanctuary & Lake',
    nameGu: 'થોળ પક્ષી અભયારણ્ય અને તળાવ',
    category: 'Optional • Wildlife & Nature',
    categoryGu: 'વૈકલ્પિક • વન્યજીવન અને કુદરત',
    distanceFromPrev: 'Separate nature excursion from Kalol',
    approxDuration: 'Half-day excursion recommended',
    ticketPrice: pendingEn,
    ticketPriceGu: pendingGu,
    openingHours: pendingEn,
    openingHoursGu: pendingGu,
    notes: 'Thol is a wetland bird sanctuary and Ramsar Site. Check current forest entry rules, seasonal conditions and birding access.',
    notesGu: 'થોળ પક્ષી અભયારણ્ય અને Ramsar સ્થળ છે. વન પ્રવેશ નિયમો, મોસમી સ્થિતિ અને મુલાકાતની મંજૂરી ચકાસો.',
    mapQuery: 'Thol Bird Sanctuary, Thol, Gujarat',
    image: '',
  },
  {
    id: 'indroda-nature-park',
    day: 0,
    isOptional: true,
    name: 'Indroda Nature Park',
    nameGu: 'ઇન્દ્રોડા નેચર પાર્ક',
    category: 'Optional • Nature & Family',
    categoryGu: 'વૈકલ્પિક • કુદરત અને પરિવાર',
    distanceFromPrev: 'Separate excursion from Kalol',
    approxDuration: pendingEn,
    ticketPrice: pendingEn,
    ticketPriceGu: pendingGu,
    openingHours: pendingEn,
    openingHoursGu: pendingGu,
    notes: 'Check park operating days, entry rates and current facilities before visiting.',
    notesGu: 'મુલાકાત પહેલાં પાર્કના દિવસો, પ્રવેશ ફી અને સુવિધાઓ ચકાસો.',
    mapQuery: 'Indroda Nature Park Gandhinagar Gujarat',
    image: '',
  },
];

const GU_TEXT = {
  'Starting Point (Kalol)': 'શરૂઆતનું સ્થળ (કલોલ)',
  'Drive from Kalol (verify live route)': 'કલોલથી પ્રવાસ (Maps રૂટ ચકાસો)',
  'Separate excursion from Kalol': 'કલોલથી અલગ પ્રવાસ',
  'Half-day excursion recommended': 'અડધા દિવસના પ્રવાસની ભલામણ',
  [pendingEn]: pendingGu,
};

const mapStopWithGuFallbacks = (stop) => ({
  ...stop,
  nameGu: stop.nameGu || stop.name,
  categoryGu: stop.categoryGu || stop.category,
  ticketPriceGu: stop.ticketPriceGu || stop.ticketPrice || pendingGu,
  openingHoursGu: stop.openingHoursGu || stop.openingHours || pendingGu,
  distanceFromPrevGu:
    stop.distanceFromPrevGu || GU_TEXT[stop.distanceFromPrev] || stop.distanceFromPrev,
  approxDurationGu:
    stop.approxDurationGu || GU_TEXT[stop.approxDuration] || stop.approxDuration,
});

export const DAY_STOPS = {
  '1': RAW_DAY_STOPS['1'].map(mapStopWithGuFallbacks),
  '2': RAW_DAY_STOPS['2'].map(mapStopWithGuFallbacks),
  '3': RAW_DAY_STOPS['3'].map(mapStopWithGuFallbacks),
};

export const OPTIONAL_ATTRACTIONS = RAW_OPTIONAL_ATTRACTIONS.map(mapStopWithGuFallbacks);

export const FOOD_ITEMS = [
  {
    id: 'kalol-gujarati-food',
    name: 'Gujarati Thali & Local Dining',
    nameGu: 'ગુજરાતી થાળી અને સ્થાનિક ભોજન',
    tag: 'Meals',
    tagGu: 'ભોજન',
    description: 'Check local restaurants, timings, hygiene and prices before visiting.',
    descriptionGu: 'સ્થાનિક રેસ્ટોરન્ટ, સમય, સ્વચ્છતા અને ભાવ ચકાસો.',
    image: '',
  },
  {
    id: 'kalol-farsan-snacks',
    name: 'Farsan, Tea & Snacks',
    nameGu: 'ફરસાણ, ચા અને નાસ્તો',
    tag: 'Snacks',
    tagGu: 'નાસ્તો',
    description: 'Explore local food stalls and shops in Kalol Main Market.',
    descriptionGu: 'કલોલ મુખ્ય બજારમાં સ્થાનિક નાસ્તાની દુકાનો શોધો.',
    image: '',
  },
];

export const MARKETS = [
  {
    id: 'kalol-main-market',
    name: 'Kalol Main Market',
    nameGu: 'કલોલ મુખ્ય બજાર',
    specialty: 'Everyday shopping, garments, local goods and snacks.',
    specialtyGu: 'રોજિંદી ખરીદી, કપડાં, સ્થાનિક સામાન અને નાસ્તો.',
    mapQuery: 'Kalol Main Market, Kalol, Gujarat',
    image: '',
  },
];

export const TICKET_ITEMS = [
  { id: 'adalajEntry', nameKey: 'ticketAdalaj', rateKey: 'ticketAdalajRate', defaultChecked: false },
  { id: 'akshardhamEntry', nameKey: 'ticketAkshardham', rateKey: 'ticketAkshardhamRate', defaultChecked: false },
  { id: 'tholEntry', nameKey: 'ticketThol', rateKey: 'ticketTholRate', defaultChecked: false },
];

// Zero is used internally for calculator compatibility only; these are NOT free entry.
export const RATES = {
  adalajEntry: { adult: 0, child: 0, senior: 0 },
  akshardhamEntry: { adult: 0, child: 0, senior: 0 },
  tholEntry: { adult: 0, child: 0, senior: 0 },
};

export const TRANSPORT_MODES = [
  { id: 'auto', key: 'modeAuto' },
  { id: 'cab', key: 'modeCab' },
  { id: 'car', key: 'modeCar' },
];

export const DEFAULT_START = 'Kalol Railway Station, Gujarat';

export const DEFAULT_BUDGET = {
  adults: 2,
  children: 1,
  seniors: 0,
  days: 3,
  mode: 'cab',
  meal: 350,
  transport: 900,
  shopping: 1000,
  tickets: {
    adalajEntry: false,
    akshardhamEntry: false,
    tholEntry: false,
  },
};

export const STORAGE_KEY = 'gujarat_travel_my_trip_kalol_v1';

export const ALL_STOPS = [
  ...DAY_STOPS['1'],
  ...DAY_STOPS['2'],
  ...DAY_STOPS['3'],
  ...OPTIONAL_ATTRACTIONS,
];

export const completeRouteStops = () => [
  ...DAY_STOPS['1'],
  ...DAY_STOPS['2'],
];

export const day3RouteStops = () => [...DAY_STOPS['3']];

export const SOURCES = [
  {
    en: 'Gandhinagar District – Places of Interest',
    gu: 'ગાંધીનગર જિલ્લો – જોવાલાયક સ્થળો',
    href: 'https://gandhinagar.nic.in/places-of-interest/',
  },
  {
    en: 'Gujarat Tourism – Ahmedabad & Gandhinagar Brochure',
    gu: 'ગુજરાત ટુરિઝમ – અમદાવાદ અને ગાંધીનગર માર્ગદર્શિકા',
    href: 'https://www.gujarattourism.com/content/dam/gujrattourism/images/ebroucher/Explore_Ahmedabad_n_Gandhinagar_Brochure.pdf',
  },
  {
    en: 'Ahmedabad District – Places of Interest',
    gu: 'અમદાવાદ જિલ્લો – જોવાલાયક સ્થળો',
    href: 'https://ahmedabad.nic.in/places-of-interest/',
  },
];

export const GETTING_AROUND = [
  {
    id: 'kalol-transport',
    icon: 'car',
    title: { en: 'Autos, Cabs & Private Cars', gu: 'ઓટો, કેબ અને ખાનગી કાર' },
    body: {
      en: 'Use local autos for short city trips. For Adalaj, Gandhinagar and Thol, a private car or hired cab is practical. Confirm current public transport options.',
      gu: 'શહેરમાં ટૂંકા પ્રવાસ માટે ઓટો વાપરો. અડાલજ, ગાંધીનગર અને થોળ માટે ખાનગી કાર અથવા કેબ અનુકૂળ છે. જાહેર પરિવહનના વિકલ્પો ચકાસો.',
    },
  },
];

export const ESSENTIALS = [
  {
    id: 'verification',
    tone: 'alert',
    openByDefault: true,
    title: { en: 'Visitor Information & Verification', gu: 'મુલાકાત માહિતી અને ચકાસણી' },
    body: {
      en: 'Confirm current opening hours, ticket rates, temple rules, museum schedules and Thol sanctuary entry conditions before travel. Pending fees are excluded from totals and do NOT mean free entry.',
      gu: 'મુસાફરી પહેલાં સમય, ટિકિટ, મંદિરના નિયમો, મ્યુઝિયમ સમય અને થોળ પ્રવેશની શરતો ચકાસો. બાકી ફી કુલમાં સામેલ નથી અને તેનો અર્થ મફત પ્રવેશ નથી.',
    },
  },
  {
    id: 'safety',
    title: { en: 'Emergency & Safety', gu: 'ઇમરજન્સી અને સલામતી' },
    body: { en: 'Emergency: 112 | Ambulance: 108.', gu: 'ઇમરજન્સી: 112 | એમ્બ્યુલન્સ: 108.' },
  },
];

export const I18N = {
  brand: { en: 'Gujarat Travel Assistant', gu: 'ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ' },
  navDestinations: { en: 'Itinerary', gu: 'પ્રવાસ કાર્યક્રમ' },
  navFood: { en: 'Food Finder', gu: 'ફૂડ ફાઇન્ડર' },
  navStay: { en: 'Stay Options', gu: 'રહેવાના વિકલ્પો' },
  navBudget: { en: 'Budget & Maps', gu: 'બજેટ અને મેપ્સ' },
  myTrip: { en: 'My Trip', gu: 'મારી ટ્રિપ' },
  langBtn: { en: 'ગુજરાતી', gu: 'EN' },

  heroEyebrow: { en: 'GUJARAT TRAVEL ASSISTANT • KALOL GUIDE', gu: 'ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ • કલોલ ગાઇડ' },
  heroTitle: { en: 'Kalol Explorer', gu: 'કલોલ એક્સપ્લોરર' },
  heroDesc: {
    en: 'Explore Kalol city, Adalaj Stepwell, Trimandir, Gandhinagar heritage and optional Thol Bird Sanctuary with a flexible 3-day plan.',
    gu: 'કલોલ શહેર, અડાલજની વાવ, ત્રિમંદિર, ગાંધીનગરના ઐતિહાસિક સ્થળો અને વૈકલ્પિક થોળ પક્ષી અભયારણ્ય સાથે 3 દિવસનો પ્રવાસ.',
  },
  heroQuote: { en: '“Gujarat... A Journey of Endless Beauty”', gu: '“ગુજરાત... અનંત સુંદરતાની સફર”' },
  heroChip: { en: 'City + Heritage + Nature', gu: 'શહેર + વારસો + કુદરત' },
  heroNote: { en: 'Verify fees & visitor timings', gu: 'ફી અને મુલાકાત સમય ચકાસો' },
  heroCardTitle: { en: 'KALOL & GANDHINAGAR CIRCUIT', gu: 'કલોલ અને ગાંધીનગર પ્રવાસ' },
  heroCoords: { en: 'Kalol, Gandhinagar District', gu: 'કલોલ, ગાંધીનગર જિલ્લો' },
  heroCardBadge: { en: 'Pending fees excluded (NOT free entry)', gu: 'બાકી ફી ગણતરીમાં નથી (મફત નથી)' },
  heroCardPlace: { en: 'Kalol, Gujarat', gu: 'કલોલ, ગુજરાત' },

  tab1: { en: '1. Day 1 – Kalol City', gu: '1. દિવસ 1 – કલોલ શહેર' },
  tab2: { en: '2. Day 2 – Adalaj', gu: '2. દિવસ 2 – અડાલજ' },
  tab3: { en: '3. Day 3 – Gandhinagar', gu: '3. દિવસ 3 – ગાંધીનગર' },
  tab4: { en: '4. Food & Shopping', gu: '4. ભોજન અને શોપિંગ' },
  tab5: { en: '5. Budget & Maps', gu: '5. બજેટ અને મેપ્સ' },

  startTitle: { en: 'CUSTOM STARTING POINT', gu: 'તમારું પ્રારંભિક સ્થળ' },
  startHelp: { en: 'Updates Google Maps links locally.', gu: 'Google Maps લિંક અપડેટ કરે છે.' },
  startPlaceholder: { en: 'e.g. Kalol Railway Station...', gu: 'દા.ત. કલોલ રેલવે સ્ટેશન...' },

  day1Kicker: { en: 'DAY 01', gu: 'દિવસ 01' },
  day1Areas: { en: 'Kalol City • Local Market', gu: 'કલોલ શહેર • સ્થાનિક બજાર' },
  day1Title: { en: 'Day 1 – Kalol City & Market', gu: 'દિવસ 1 – કલોલ શહેર અને બજાર' },
  day1Desc: { en: 'Explore the city, local garden options, market and food stops.', gu: 'શહેર, સ્થાનિક બગીચાના વિકલ્પો, બજાર અને ભોજનની મુલાકાત લો.' },
  day1Route: { en: 'Day 1 Route on Maps', gu: 'દિવસ 1 નો મેપ્સ રૂટ' },

  day2Kicker: { en: 'DAY 02', gu: 'દિવસ 02' },
  day2Areas: { en: 'Adalaj Stepwell • Trimandir', gu: 'અડાલજની વાવ • ત્રિમંદિર' },
  day2Title: { en: 'Day 2 – Adalaj Heritage & Temple', gu: 'દિવસ 2 – અડાલજ વારસો અને મંદિર' },
  day2Desc: { en: 'Visit the historic stepwell and nearby Trimandir complex.', gu: 'ઐતિહાસિક વાવ અને નજીકના ત્રિમંદિર પરિસરની મુલાકાત લો.' },
  day2Route: { en: 'Day 2 Route on Maps', gu: 'દિવસ 2 નો મેપ્સ રૂટ' },

  day3Kicker: { en: 'DAY 03 • GANDHINAGAR', gu: 'દિવસ 03 • ગાંધીનગર' },
  day3Title: { en: 'Day 3 – Gandhinagar Culture & Heritage', gu: 'દિવસ 3 – ગાંધીનગર સંસ્કૃતિ અને વારસો' },
  day3Desc: { en: 'Plan a separate excursion to Akshardham and Dandi Kutir. Confirm visitor schedules before travel.', gu: 'અક્ષરધામ અને દાંડી કુટીર માટે અલગ પ્રવાસ રાખો. મુસાફરી પહેલાં મુલાકાત સમય ચકાસો.' },
  day3Route: { en: 'Day 3 Route on Maps', gu: 'દિવસ 3 નો મેપ્સ રૂટ' },

  optionalKicker: { en: 'OPTIONAL NATURE EXCURSION', gu: 'વૈકલ્પિક કુદરતી પ્રવાસ' },
  optionalTitle: { en: 'Thol Bird Sanctuary & Lake', gu: 'થોળ પક્ષી અભયારણ્ય અને તળાવ' },
  optionalDesc: { en: 'Check seasonal bird activity, access rules and current conditions before visiting.', gu: 'મુલાકાત પહેલાં મોસમી પક્ષીઓ, પ્રવેશ નિયમો અને હાલની સ્થિતિ ચકાસો.' },

  foodKicker: { en: 'LOCAL DINING', gu: 'સ્થાનિક ભોજન' },
  foodTitle: { en: 'Food & Shopping', gu: 'ભોજન અને શોપિંગ' },
  foodDesc: { en: 'Confirm local timings, prices and shop availability.', gu: 'સ્થાનિક સમય, ભાવ અને દુકાનોની ઉપલબ્ધતા ચકાસો.' },
  foodSpecialties: { en: 'Local Food Options', gu: 'સ્થાનિક ભોજન વિકલ્પો' },
  openFinder: { en: 'Open Food Finder →', gu: 'ફૂડ ફાઇન્ડર ખોલો →' },
  findInFinder: { en: 'Find in Food Finder →', gu: 'ફૂડ ફાઇન્ડરમાં જુઓ →' },
  textileTitle: { en: 'Markets', gu: 'બજાર' },
  navigateMarket: { en: 'Navigate to Market', gu: 'બજારનો નકશો' },

  budgetKicker: { en: 'TRIP PLANNER', gu: 'ટ્રિપ પ્લાનર' },
  budgetTitle: { en: 'Budget Estimator', gu: 'બજેટ અંદાજ' },
  budgetSub: { en: 'Pending ticket costs are NOT included (NOT free entry)', gu: 'બાકી ટિકિટ ખર્ચ સામેલ નથી (મફત પ્રવેશ નથી)' },
  adults: { en: 'Adults', gu: 'પુખ્ત' },
  seniors: { en: 'Seniors', gu: 'સિનિયર' },
  children: { en: 'Children', gu: 'બાળકો' },
  numDays: { en: 'Days', gu: 'દિવસ' },
  days2: { en: '2 Days', gu: '2 દિવસ' },
  days3: { en: '3 Days', gu: '3 દિવસ' },
  transportMode: { en: 'Transport', gu: 'પરિવહન' },
  modeAuto: { en: 'Auto-Rickshaw', gu: 'ઓટો-રિક્ષા' },
  modeCab: { en: 'Cab', gu: 'કેબ' },
  modeCar: { en: 'Private Car', gu: 'ખાનગી કાર' },

  ticketsTitle: { en: '1. Tickets', gu: '1. ટિકિટ' },
  ticketsBadge: { en: 'Not Included Yet', gu: 'ગણતરીમાં બાકી' },
  ticketsHelp: { en: 'Pending fees use ₹0 internally ONLY because they are unverified—NOT free entry.', gu: 'બાકી ફી અજ્ઞાત હોવાથી અંદરથી ₹0 છે—મફત પ્રવેશ નથી.' },
  ticketAdalaj: { en: 'Adalaj Stepwell Entry (Pending)', gu: 'અડાલજની વાવ પ્રવેશ (બાકી)' },
  ticketAdalajRate: { en: 'Verification Pending – NOT included in total', gu: 'ચકાસણી બાકી – કુલ ખર્ચમાં સામેલ નથી' },
  ticketAkshardham: { en: 'Akshardham Entry / Exhibitions (Pending)', gu: 'અક્ષરધામ પ્રવેશ / પ્રદર્શન (બાકી)' },
  ticketAkshardhamRate: { en: 'Verification Pending – NOT included in total', gu: 'ચકાસણી બાકી – કુલ ખર્ચમાં સામેલ નથી' },
  ticketThol: { en: 'Thol Sanctuary Entry (Pending)', gu: 'થોળ અભયારણ્ય પ્રવેશ (બાકી)' },
  ticketTholRate: { en: 'Verification Pending – NOT included in total', gu: 'ચકાસણી બાકી – કુલ ખર્ચમાં સામેલ નથી' },
  ageNote: { en: 'Confirm entry rules and visitor access locally.', gu: 'પ્રવેશ નિયમો અને મુલાકાતની મંજૂરી સ્થળ પર ચકાસો.' },

  estTitle: { en: '2. Estimates', gu: '2. અંદાજ' },
  estBadge: { en: 'Editable', gu: 'બદલી શકાય' },
  estHelp: { en: 'Editable planning estimates, not confirmed local prices.', gu: 'બદલી શકાય તેવા અંદાજ; સ્થાનિક ભાવની પુષ્ટિ નથી.' },
  estFood: { en: 'Food (₹/person/day)', gu: 'ભોજન (₹/વ્યક્તિ/દિવસ)' },
  estFoodHelp: { en: 'Meals & snacks', gu: 'ભોજન અને નાસ્તો' },
  estTransport: { en: 'Transport (₹/group/day)', gu: 'પરિવહન (₹/ગ્રુપ/દિવસ)' },
  estTransportMode: { en: 'Mode:', gu: 'સાધન:' },
  estEditable: { en: '(editable)', gu: '(બદલી શકાય)' },
  estShopping: { en: 'Shopping (₹ total)', gu: 'શોપિંગ (₹ કુલ)' },
  estShoppingHelp: { en: 'Souvenirs & misc', gu: 'સંભારણા અને અન્ય' },
  resTickets: { en: 'Tickets (Not Included)', gu: 'ટિકિટ (સામેલ નથી)' },
  resFood: { en: 'Food (Est.)', gu: 'ભોજન (અંદાજ)' },
  resTransport: { en: 'Transport (Est.)', gu: 'પરિવહન (અંદાજ)' },
  resShopping: { en: 'Shopping (Est.)', gu: 'શોપિંગ (અંદાજ)' },
  resTotal: { en: 'ESTIMATED TRIP BUDGET (EXCL. PENDING TICKETS)', gu: 'અંદાજિત ટ્રિપ બજેટ (બાકી ટિકિટ સિવાય)' },
  perPerson: { en: '/ person', gu: '/ વ્યક્તિ' },

  pdfWithBudget: { en: 'Download PDF with Budget', gu: 'બજેટ સાથે PDF' },
  actionsTitle: { en: 'Trip Actions', gu: 'ટ્રિપ ક્રિયાઓ' },
  ready: { en: 'READY', gu: 'તૈયાર' },
  openRoute: { en: 'Open Route on Google Maps', gu: 'Google Maps માં રૂટ' },
  routeNote: { en: 'Day 1 & Day 2 core route; Day 3 Gandhinagar excursion separate. Thol is optional.', gu: 'દિવસ 1 અને 2 મુખ્ય રૂટ; દિવસ 3 ગાંધીનગર પ્રવાસ અલગ. થોળ વૈકલ્પિક છે.' },
  pdfItin: { en: 'Download PDF Itinerary', gu: 'PDF પ્રવાસ કાર્યક્રમ' },
  reset: { en: 'Reset Plan', gu: 'રીસેટ' },
  toolsTitle: { en: 'QUICK TOOLS', gu: 'ઝડપી ટૂલ્સ' },
  addAll: { en: '+ Add All Places', gu: '+ બધાં સ્થળો ઉમેરો' },
  savedWord: { en: 'saved', gu: 'સેવ' },
  copy: { en: 'Copy Plan', gu: 'કોપી' },
  copied: { en: 'Copied!', gu: 'કોપી થયું!' },
  share: { en: 'Share WhatsApp', gu: 'WhatsApp' },
  stay: { en: 'Stay Options', gu: 'રહેવાના વિકલ્પો' },
  safety: { en: 'Safety Tips', gu: 'સલામતી' },
  gettingTitle: { en: 'Getting Around', gu: 'મુસાફરી' },
  essentialsTitle: { en: 'Essentials', gu: 'જરૂરી માહિતી' },
  verifyStatus: { en: 'VERIFY', gu: 'ચકાસો' },
  stopNo: { en: 'Stop #', gu: 'સ્ટોપ #' },
  save: { en: 'Save', gu: 'સેવ' },
  saved: { en: '✓ Saved', gu: '✓ સેવ કર્યું' },
  distance: { en: 'Distance:', gu: 'અંતર:' },
  ticket: { en: 'Ticket:', gu: 'ટિકિટ:' },
  hours: { en: 'Hours:', gu: 'સમય:' },
  directions: { en: 'Google Maps Directions', gu: 'ગૂગલ મેપ્સ દિશા' },
  openFoodFinder: { en: 'Food Finder', gu: 'ફૂડ ફાઇન્ડર' },
  foodFinderTitle: { en: 'Kalol Food Finder', gu: 'કલોલ ફૂડ ફાઇન્ડર' },
  all: { en: 'All', gu: 'બધું' },
  findOnMaps: { en: 'Find on Maps', gu: 'મેપ્સ પર શોધો' },
  myTripModalTitle: { en: 'My Saved Kalol Trip', gu: 'મારી સેવ કરેલી કલોલ ટ્રિપ' },
  noSaved: { en: 'No attractions saved yet.', gu: 'કોઈ સ્થળ સેવ નથી.' },
  clearAll: { en: 'Clear All', gu: 'બધું દૂર કરો' },
  done: { en: 'Done', gu: 'પૂર્ણ' },
  day: { en: 'Day', gu: 'દિવસ' },
  close: { en: 'Close', gu: 'બંધ કરો' },
  remove: { en: 'Remove', gu: 'દૂર કરો' },
  toastSaved: { en: 'Saved', gu: 'સેવ કર્યું' },
  toastRemoved: { en: 'Removed', gu: 'દૂર કર્યું' },
  toastAddedAll: { en: 'Added all', gu: 'બધાં ઉમેર્યાં' },
  toastCleared: { en: 'Cleared', gu: 'ખાલી કર્યું' },
  toastCopied: { en: 'Copied', gu: 'કોપી થયું' },
  toastCopyFail: { en: 'Copy failed', gu: 'કોપી ન થયું' },
  toastReset: { en: 'Reset', gu: 'રીસેટ' },
  toastPdf: { en: 'Choose “Save as PDF”', gu: '“Save as PDF” પસંદ કરો' },
  toastShare: { en: 'Opening WhatsApp…', gu: 'WhatsApp ખુલે છે…' },
  toastStay: { en: 'Opening hotels…', gu: 'હોટેલ શોધ ખુલે છે…' },
  toastRoute: { en: 'Opening route…', gu: 'રૂટ ખુલે છે…' },
  toastSafety: { en: 'Safety Tips', gu: 'સલામતી' },
  toastLang: { en: 'Language: English', gu: 'ભાષા: ગુજરાતી' },
  sourcesTitle: { en: 'Sources', gu: 'સ્ત્રોત' },
  sourcesIntro: {
    en: 'Official district and tourism references; unverified fees, timings and local details remain Verification Pending.',
    gu: 'સત્તાવાર જિલ્લા અને ટુરિઝમ સંદર્ભો; અજાણી ફી, સમય અને સ્થાનિક માહિતી ચકાસણી બાકી છે.',
  },
};

export const TABS = [
  { id: 'day-1', key: 'tab1' },
  { id: 'day-2', key: 'tab2' },
  { id: 'day-3', key: 'tab3' },
  { id: 'food-shopping', key: 'tab4' },
  { id: 'budget-estimator', key: 'tab5' },
];
