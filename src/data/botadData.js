export const CITY_META = {
  slug: 'botad',
  nameEn: 'Botad',
  nameGu: 'બોટાદ',
  mapsQuerySuffix: 'Botad Gujarat India',
  brandHeader: 'BOTAD EXPLORER – GUJARAT TRAVEL ASSISTANT',
  art: 'botad',
};

export const STORAGE_KEY = 'gujarat_travel_my_trip_botad_v1';

export const EMERGENCY_CONTACTS = {
  unified: '112',
  ambulance: '108',
};

const pendingEn = 'Verification Pending (confirm locally)';
const pendingGu = 'ચકાસણી બાકી (સ્થળ પર ખાતરી કરો)';

const RAW_DAY_STOPS = {
  '1': [
    {
      id: 'salangpur-hanuman-mandir',
      day: 1,
      stopNumber: 1,
      name: 'Shri Kashtabhanjan Dev Hanumanji Mandir, Salangpur',
      nameGu: 'શ્રી કષ્ટભંજન દેવ હનુમાનજી મંદિર, સાળંગપુર',
      category: 'Pilgrimage',
      categoryGu: 'તીર્થ',
      distanceFromPrev: 'Botad District Circuit',
      approxDuration: pendingEn,
      ticketPrice: pendingEn,
      ticketPriceGu: pendingGu,
      openingHours: 'Darshan closed 10:30–11:15 AM, 12:00–3:30 PM, 6:45–7:45 PM and 9:00 PM–5:30 AM. Shringar Aarti: 5:45 AM (Mon, Wed, Thu, Fri, Sun); Mangala Aarti: 5:30 AM and Shringar Aarti: 7:00 AM (Tue, Sat and Purnima days); Sandhya Aarti: 6:30 PM. Festival timings may change; confirm on the temple site.',
      openingHoursGu: 'દર્શન બંધ: સવારે 10:30–11:15, બપોરે 12:00–3:30, સાંજે 6:45–7:45 અને રાત્રે 9:00 થી સવારે 5:30. શણગાર આરતી: સવારે 5:45 (સોમ, બુધ, ગુરુ, શુક્ર, રવિ); મંગળા આરતી: સવારે 5:30 અને શણગાર આરતી: સવારે 7:00 (મંગળ, શનિ અને પૂનમના દિવસે); સંધ્યા આરતી: સાંજે 6:30. તહેવારમાં સમય બદલાઈ શકે; મંદિરની વેબસાઇટ પર ખાતરી કરો.',
      sourceUrl: 'https://salangpurhanumanji.org/darshan-timings/',
      mapQuery: 'Salangpur Hanuman Temple, Botad, Gujarat',
      image: '',
    },
  ],
  '2': [
    {
      id: 'gadhada-gopinathji-mandir',
      day: 2,
      stopNumber: 1,
      name: 'Shri Gopinathji Dev Mandir, Gadhada',
      nameGu: 'શ્રી ગોપીનાથજી દેવ મંદિર, ગઢડા',
      category: 'Heritage Temple',
      categoryGu: 'ઐતિહાસિક મંદિર',
      distanceFromPrev: 'Botad District Circuit',
      approxDuration: pendingEn,
      ticketPrice: pendingEn,
      ticketPriceGu: pendingGu,
      openingHours: pendingEn,
      openingHoursGu: pendingGu,
      sourceUrl: 'https://botad.nic.in/places-of-interest/',
      mapQuery: 'Gadhada Swaminarayan Mandir, Botad, Gujarat',
      image: '',
    },
    {
      id: 'kundaldham-bhakt-sarovar',
      day: 2,
      stopNumber: 2,
      name: 'Kundaldham – Bhakt Sarovar',
      nameGu: 'કુંડળધામ – ભક્ત સરોવર',
      category: 'Temple & Lakefront',
      categoryGu: 'મંદિર અને સરોવર',
      distanceFromPrev: 'Botad District Circuit',
      approxDuration: pendingEn,
      ticketPrice: pendingEn,
      ticketPriceGu: pendingGu,
      openingHours: pendingEn,
      openingHoursGu: pendingGu,
      sourceUrl: '',
      mapQuery: 'Bhakt Sarovar, Kundaldham, Gujarat',
      image: '',
    },
  ],
  '3': [
    {
      id: 'velavadar-blackbuck-park',
      day: 3,
      stopNumber: 1,
      name: 'Velavadar Blackbuck National Park (Bhavnagar District)',
      nameGu: 'વેળાવદર બ્લેકબક નેશનલ પાર્ક (ભાવનગર જિલ્લો)',
      category: 'Wildlife • Outside Botad District',
      categoryGu: 'વન્યજીવન • બોટાદ જિલ્લાની બહાર',
      distanceFromPrev: 'Outside Botad district',
      approxDuration: pendingEn,
      ticketPrice: 'Indians: car/jeep (up to 6) ₹400; 25% extra on weekends; guide/hire separate',
      ticketPriceGu: 'ભારતીય: કાર/જીપ (6 સુધી) ₹400; વીકએન્ડમાં 25% વધુ; ગાઇડ/ભાડું અલગ',
      openingHours: 'Closed 16 Jun–15 Oct. 16 Oct–Feb: 6:30–11:30 AM, 2–7 PM. 1 Mar–15 Jun: 6–11 AM, 2:30–7:30 PM',
      openingHoursGu: '16 જૂન–15 ઑક્ટોબર બંધ. 16 ઑક્ટો–ફેબ્રુ: 6:30–11:30, 2–7. 1 માર્ચ–15 જૂન: 6–11, 2:30–7:30',
      sourceUrl: 'https://girlion.gujarat.gov.in/AboutVelavadarNationalPark.aspx',
      mapQuery: 'Velavadar Blackbuck National Park, Gujarat',
      image: '',
    },
  ],
};

export const OPTIONAL_ATTRACTIONS = [];

const mapStopWithGuFallbacks = (stop) => ({
  ...stop,
  nameGu: stop.nameGu || stop.name,
  categoryGu: stop.categoryGu || stop.category,
  ticketPriceGu: stop.ticketPriceGu || stop.ticketPrice || pendingGu,
  openingHoursGu: stop.openingHoursGu || stop.openingHours || pendingGu,
  distanceFromPrevGu:
    stop.distanceFromPrev === 'Outside Botad district' ? 'બોટાદ જિલ્લાની બહાર' : 'બોટાદ જિલ્લા પ્રવાસ',
  approxDurationGu: pendingGu,
});

export const DAY_STOPS = {
  '1': RAW_DAY_STOPS['1'].map(mapStopWithGuFallbacks),
  '2': RAW_DAY_STOPS['2'].map(mapStopWithGuFallbacks),
  '3': RAW_DAY_STOPS['3'].map(mapStopWithGuFallbacks),
};

export const FOOD_ITEMS = [];
export const MARKETS = [];

export const TICKET_ITEMS = [];
export const RATES = {};

export const DEFAULT_BUDGET = {
  adults: 2,
  children: 1,
  seniors: 0,
  days: 3,
  mode: 'cab',
  meal: 350,
  transport: 650,
  shopping: 1000,
  tickets: {},
};

export const SOURCES = [
  { en: 'Salangpur Temple – Darshan Timings (temple site)', gu: 'સાળંગપુર મંદિર – દર્શન સમય (મંદિરની સાઇટ)', href: 'https://salangpurhanumanji.org/darshan-timings/' },
  { en: 'Botad District – Places of Interest', gu: 'બોટાદ જિલ્લો – જોવાલાયક સ્થળો', href: 'https://botad.nic.in/places-of-interest/' },
  { en: 'Velavadar National Park – Forest Department', gu: 'વેળાવદર નેશનલ પાર્ક – વન વિભાગ', href: 'https://girlion.gujarat.gov.in/AboutVelavadarNationalPark.aspx' },
];

export const ALL_STOPS = [
  ...DAY_STOPS['1'],
  ...DAY_STOPS['2'],
  ...DAY_STOPS['3'],
  ...OPTIONAL_ATTRACTIONS,
];

export const completeRouteStops = () => [...DAY_STOPS['1'], ...DAY_STOPS['2']];
export const day3RouteStops = () => [...DAY_STOPS['3']];

export const TRANSPORT_MODES = [
  { id: 'auto', key: 'modeAuto' },
  { id: 'cab', key: 'modeCab' },
  { id: 'car', key: 'modeCar' },
];

export const DEFAULT_START = 'Botad Junction, Gujarat';

export const GETTING_AROUND = [
  {
    id: 'local-transit',
    icon: 'car',
    title: { en: 'Autos & Cabs', gu: 'ઓટો અને કેબ' },
    body: {
      en: 'Confirm availability and fares locally, especially for Velavadar.',
      gu: 'ઉપલબ્ધતા અને ભાડું સ્થળ પર ચકાસો, ખાસ કરીને વેળાવદર માટે.',
    },
  },
];

export const ESSENTIALS = [
  {
    id: 'verify',
    tone: 'alert',
    openByDefault: true,
    title: { en: 'Verify Before Travel', gu: 'પ્રવાસ પહેલાં ચકાસો' },
    body: {
      en: 'Darshan timings, fees and park rules can change.',
      gu: 'દર્શન સમય, ફી અને પાર્કના નિયમો બદલાઈ શકે છે.',
    },
  },
  {
    id: 'safety',
    title: { en: 'Emergency', gu: 'ઇમરજન્સી' },
    body: { en: 'Emergency: 112 | Ambulance: 108.', gu: 'ઇમરજન્સી: 112 | એમ્બ્યુલન્સ: 108.' },
  },
];

export const I18N = {
  brand: { en: 'Gujarat Travel Assistant', gu: 'ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ' },
  navDestinations: { en: 'Itinerary', gu: 'પ્રવાસ કાર્યક્રમ' },
  navFood: { en: 'Food Finder', gu: 'ફૂડ ફાઇન્ડર' },
  navStay: { en: 'Stay Options', gu: 'રહેવાના વિકલ્પો' },
  navBudget: { en: 'Budget & Maps', gu: 'બજેટ અને મેપ્સ' },
  myTrip: { en: "Saved stops", gu: "સાચવેલા સ્ટોપ્સ" },
  langBtn: { en: 'ગુજરાતી', gu: 'EN' },
  heroEyebrow: { en: 'GUJARAT TRAVEL ASSISTANT • BOTAD GUIDE', gu: 'ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ • બોટાદ ગાઇડ' },
  heroTitle: { en: 'Botad Explorer', gu: 'બોટાદ એક્સપ્લોરર' },
  heroDesc: { en: 'Salangpur, Gadhada and Kundaldham, with a separate Velavadar excursion in Bhavnagar district.', gu: 'સાળંગપુર, ગઢડા અને કુંડળધામ, સાથે ભાવનગર જિલ્લામાં વેળાવદરનો અલગ પ્રવાસ.' },
  heroQuote: {
    en: '“Verify timings, fees, and routes before travel.”',
    gu: '“પ્રવાસ પહેલાં સમય, ફી અને રૂટ ચકાસો.”',
  },
  heroChip: { en: '2 Botad Days + 1 Excursion', gu: '2 બોટાદ દિવસ + 1 પ્રવાસ' },
  heroNote: { en: 'Fees & hours: Verification Pending', gu: 'ફી અને સમય: ચકાસણી બાકી' },
  heroCardTitle: { en: 'BOTAD DISTRICT', gu: 'બોટાદ જિલ્લો' },
  heroCoords: { en: 'Botad District, GJ', gu: 'બોટાદ જિલ્લો, ગુજરાત' },
  heroCardBadge: { en: 'No free-entry assumption for pending fees', gu: 'બાકી ફી માટે મફત પ્રવેશ માન્ય નથી' },
  heroCardPlace: { en: 'Botad, GJ', gu: 'બોટાદ, ગુજરાત' },
  tab1: { en: '1. Day 1 – Salangpur', gu: '1. દિવસ 1 – સાળંગપુર' },
  tab2: { en: '2. Day 2 – Gadhada', gu: '2. દિવસ 2 – ગઢડા' },
  tab3: { en: '3. Day 3 – Velavadar', gu: '3. દિવસ 3 – વેળાવદર' },
  tab4: { en: '4. Food & Markets', gu: '4. ભોજન અને બજાર' },
  tab5: { en: '5. Budget & Maps', gu: '5. બજેટ અને મેપ્સ' },
  startTitle: { en: 'CUSTOM STARTING POINT', gu: 'શરૂઆતનું સ્થળ' },
  startHelp: {
    en: 'Updates stop directions, routes, and hotel search on Google Maps.',
    gu: 'Google Maps પર દિશા, રૂટ અને હોટેલ શોધ અપડેટ કરે છે.',
  },
  startPlaceholder: { en: 'e.g., Botad Junction...', gu: 'દા.ત. બોટાદ જંક્શન...' },
  day1Kicker: { en: 'DAY 01', gu: 'દિવસ 01' },
  day1Areas: { en: 'Salangpur', gu: 'સાળંગપુર' },
  day1Title: { en: 'Day 1 – Salangpur Darshan', gu: 'દિવસ 1 – સાળંગપુર દર્શન' },
  day1Desc: { en: 'Check darshan closure times before you go.', gu: 'જતાં પહેલાં દર્શન બંધ રહેવાનો સમય ચકાસો.' },
  day1Route: { en: 'Day 1 Route', gu: 'દિવસ 1 રૂટ' },
  day2Kicker: { en: 'DAY 02', gu: 'દિવસ 02' },
  day2Areas: { en: 'Gadhada • Kundaldham', gu: 'ગઢડા • કુંડળધામ' },
  day2Title: { en: 'Day 2 – Gadhada & Kundaldham', gu: 'દિવસ 2 – ગઢડા અને કુંડળધામ' },
  day2Desc: { en: 'Gopinathji Dev Mandir and Bhakt Sarovar.', gu: 'ગોપીનાથજી દેવ મંદિર અને ભક્ત સરોવર.' },
  day2Route: { en: 'Day 2 Route', gu: 'દિવસ 2 રૂટ' },
  day3Kicker: { en: 'DAY 03', gu: 'દિવસ 03' },
  day3Title: { en: 'Day 3 – Velavadar (Bhavnagar District)', gu: 'દિવસ 3 – વેળાવદર (ભાવનગર જિલ્લો)' },
  day3Desc: { en: 'Separate excursion; the park is closed 16 June to 15 October.', gu: 'અલગ પ્રવાસ; પાર્ક 16 જૂનથી 15 ઑક્ટોબર બંધ રહે છે.' },
  day3Route: { en: 'Day 3 Route', gu: 'દિવસ 3 રૂટ' },
  foodKicker: { en: 'LOCAL SEARCH', gu: 'સ્થાનિક શોધ' },
  foodTitle: { en: 'Food & Markets', gu: 'ભોજન અને બજાર' },
  foodDesc: {
    en: 'No unverified restaurant listings; use Maps search for food/hotels.',
    gu: 'અચકાસાયેલ રેસ્ટોરન્ટ યાદી નથી; ભોજન/હોટેલ માટે Maps વાપરો.',
  },
  foodSpecialties: { en: 'Food Finder', gu: 'ફૂડ ફાઇન્ડર' },
  openFinder: { en: 'Maps Food Search →', gu: 'Maps ફૂડ શોધ →' },
  findInFinder: { en: 'Find on Maps →', gu: 'Maps પર શોધો →' },
  textileTitle: { en: 'Markets', gu: 'બજાર' },
  navigateMarket: { en: 'Navigate', gu: 'નકશો જુઓ' },
  budgetKicker: { en: 'ESTIMATOR', gu: 'અંદાજ' },
  budgetTitle: { en: 'Budget Estimator', gu: 'બજેટ અંદાજ' },
  budgetSub: {
    en: 'Official ticket rates pending; user estimates editable',
    gu: 'સત્તાવાર ટિકિટ દર બાકી; અંદાજ બદલી શકાય',
  },
  adults: { en: 'Adults', gu: 'પુખ્ત' },
  children: { en: 'Children', gu: 'બાળકો' },
  seniors: { en: 'Seniors', gu: 'સિનિયર' },
  numDays: { en: 'Days', gu: 'દિવસ' },
  days2: { en: '2 Days', gu: '2 દિવસ' },
  days3: { en: '3 Days', gu: '3 દિવસ' },
  transportMode: { en: 'Mode', gu: 'સાધન' },
  modeAuto: { en: 'Auto', gu: 'ઓટો' },
  modeCab: { en: 'Cab', gu: 'કેબ' },
  modeCar: { en: 'Car', gu: 'કાર' },
  ticketsTitle: { en: 'Official Tickets', gu: 'સત્તાવાર ટિકિટ' },
  ticketsBadge: { en: 'Pending', gu: 'બાકી' },
  ticketsHelp: { en: 'Entry fees are not added to the total. See each stop.', gu: 'પ્રવેશ ફી કુલમાં ઉમેરાતી નથી. દરેક સ્થળ જુઓ.' },
  ageNote: { en: 'Confirm entry/camera rules at each gate.', gu: 'દરેક ગેટ પર પ્રવેશ/કેમેરા નિયમો ચકાસો.' },
  estTitle: { en: 'Editable Estimates', gu: 'બદલી શકાય તેવા અંદાજ' },
  estBadge: { en: 'Editable', gu: 'બદલી શકાય' },
  estHelp: { en: 'Starting placeholders only.', gu: 'ફક્ત શરૂઆતના અંદાજ.' },
  estFood: { en: 'Food (₹/person/day)', gu: 'ભોજન (₹/વ્યક્તિ/દિવસ)' },
  estFoodHelp: { en: 'Editable', gu: 'બદલી શકાય' },
  estTransport: { en: 'Transport (₹/group/day)', gu: 'પરિવહન (₹/ગ્રુપ/દિવસ)' },
  estTransportMode: { en: 'Mode:', gu: 'સાધન:' },
  estEditable: { en: '(editable)', gu: '(બદલી શકાય)' },
  estShopping: { en: 'Shopping (₹ total)', gu: 'શોપિંગ (₹ કુલ)' },
  estShoppingHelp: { en: 'Editable', gu: 'બદલી શકાય' },
  resTickets: { en: 'Tickets', gu: 'ટિકિટ' },
  resFood: { en: 'Food', gu: 'ભોજન' },
  resTransport: { en: 'Transport', gu: 'પરિવહન' },
  resShopping: { en: 'Shopping', gu: 'શોપિંગ' },
  resTotal: { en: 'TOTAL ESTIMATE', gu: 'કુલ અંદાજ' },
  perPerson: { en: '/ person', gu: '/ વ્યક્તિ' },
  pdfWithBudget: { en: 'PDF with Budget', gu: 'બજેટ સાથે PDF' },
  actionsTitle: { en: 'Trip Actions', gu: 'ટ્રિપ ક્રિયાઓ' },
  ready: { en: 'DRAFT', gu: 'ડ્રાફ્ટ' },
  openRoute: { en: 'Day 1–2 Route on Maps', gu: 'દિવસ 1–2 રૂટ Maps પર' },
  routeNote: { en: 'Excludes Day 3 separate excursion.', gu: 'દિવસ 3 નો અલગ પ્રવાસ શામેલ નથી.' },
  pdfItin: { en: 'PDF Itinerary', gu: 'PDF કાર્યક્રમ' },
  reset: { en: 'Reset', gu: 'રીસેટ' },
  toolsTitle: { en: 'Quick Tools', gu: 'ઝડપી ટૂલ્સ' },
  addAll: { en: "+ Save all stops", gu: "+ બધા સ્ટોપ્સ સાચવો" },
  savedWord: { en: 'saved', gu: 'સેવ' },
  copy: { en: 'Copy', gu: 'કોપી' },
  copied: { en: 'Copied!', gu: 'કોપી થયું!' },
  share: { en: 'WhatsApp', gu: 'WhatsApp' },
  stay: { en: 'Hotels on Maps', gu: 'Maps પર હોટેલ' },
  safety: { en: 'Safety', gu: 'સલામતી' },
  gettingTitle: { en: 'Getting Around', gu: 'મુસાફરી' },
  essentialsTitle: { en: 'Essentials', gu: 'જરૂરિયાતો' },
  verifyStatus: { en: 'VERIFY', gu: 'ચકાસો' },
  stopNo: { en: 'Stop #', gu: 'સ્ટોપ #' },
  save: { en: 'Save', gu: 'સેવ' },
  saved: { en: '✓ Saved', gu: '✓ સેવ' },
  distance: { en: 'Distance:', gu: 'અંતર:' },
  ticket: { en: 'Ticket:', gu: 'ટિકિટ:' },
  hours: { en: 'Hours:', gu: 'સમય:' },
  directions: { en: 'Directions', gu: 'દિશા' },
  openFoodFinder: { en: 'Food Finder', gu: 'ફૂડ ફાઇન્ડર' },
  sourcesTitle: { en: 'Sources', gu: 'સ્ત્રોત' },
  sourcesIntro: { en: 'Temple, district and forest department pages. Confirm before travel.', gu: 'મંદિર, જિલ્લા અને વન વિભાગના પેજ. પ્રવાસ પહેલાં ખાતરી કરો.' },
  foodFinderTitle: { en: 'Food Finder', gu: 'ફૂડ ફાઇન્ડર' },
  all: { en: 'All', gu: 'બધું' },
  findOnMaps: { en: 'Find on Maps', gu: 'Maps પર શોધો' },
  myTripModalTitle: { en: "Saved stops", gu: "સાચવેલા સ્ટોપ્સ" },
  noSaved: { en: 'No stops saved.', gu: 'કોઈ સ્થળ સેવ નથી.' },
  clearAll: { en: 'Clear All', gu: 'બધું દૂર કરો' },
  done: { en: 'Done', gu: 'પૂર્ણ' },
  day: { en: 'Day', gu: 'દિવસ' },
  close: { en: 'Close', gu: 'બંધ કરો' },
  remove: { en: 'Remove', gu: 'દૂર કરો' },
  ttoastSaved: { en: "Stop saved", gu: "સ્ટોપ સાચવાયો" },
  ttoastRemoved: { en: "Stop removed", gu: "સ્ટોપ દૂર કર્યો" },
  ttoastAddedAll: { en: "All stops saved", gu: "બધા સ્ટોપ્સ સાચવ્યા" },
  ttoastCleared: { en: "Saved stops cleared", gu: "સાચવેલા સ્ટોપ્સ સાફ કર્યા" },
  toastCopied: { en: 'Copied', gu: 'કોપી થયું' },
  toastCopyFail: { en: 'Copy failed', gu: 'કોપી થયું નહીં' },
  toastReset: { en: 'Reset', gu: 'રીસેટ થયું' },
  toastPdf: { en: 'Print dialog', gu: 'પ્રિન્ટ વિન્ડો' },
  toastShare: { en: 'WhatsApp', gu: 'WhatsApp' },
  toastStay: { en: 'Opening hotel search', gu: 'હોટેલ શોધ ખુલે છે' },
  toastRoute: { en: 'Opening route', gu: 'રૂટ ખુલે છે' },
  toastSafety: { en: 'Safety', gu: 'સલામતી' },
  toastLang: { en: 'Language switched', gu: 'ભાષા બદલાઈ' },
};

export const TABS = [
  { id: 'day-1', key: 'tab1' },
  { id: 'day-2', key: 'tab2' },
  { id: 'day-3', key: 'tab3' },
  { id: 'food-shopping', key: 'tab4' },
  { id: 'budget-estimator', key: 'tab5' },
];

