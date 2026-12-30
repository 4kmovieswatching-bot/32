// Pages that use the Dumas Beach layout.
// place/lat/lon: live weather. near: added to card map searches. cards: picture for an attraction, by the start of its English name.
const img = (n) => {
  const prefix = n.startsWith('dumas-att-') ? 'destinations/dumas-beach/attractions'
    : n.startsWith('dumas-near-') ? 'destinations/dumas-beach/nearby-attractions'
    : n.startsWith('dang-att-') ? 'destinations/dang-region/attractions'
    : n.startsWith('gira-att-') ? 'destinations/gira-waterfall/attractions'
    : n.startsWith('saputara-att-') ? 'destinations/saputara/attractions'
    : n.startsWith('wilson-att-') ? 'destinations/wilson-hills/attractions'
    : n === 'statue-of-unity-sm' ? 'destinations/statue-of-unity/hero'
    : n.startsWith('statue-of-unity-') ? 'destinations/statue-of-unity/attractions'
    : null;
  return prefix ? `/images/${prefix}/${n}.webp` : `/images/${n}.webp`;
};

export const LAYOUT = {
  'mandvi-beach': {
    place: { en: 'Mandvi', gu: 'માંડવી' }, lat: 22.83, lon: 69.35, near: 'Mandvi, Gujarat',
    cards: {},
  },
  'vijay-vilas-palace': {
    place: { en: 'Mandvi', gu: 'માંડવી' }, lat: 22.83, lon: 69.35, near: 'Mandvi, Gujarat',
    cards: {},
  },
  'lakhpat-fort': {
    place: { en: 'Lakhpat', gu: 'લખપત' }, lat: 23.83, lon: 68.78, near: 'Lakhpat, Gujarat',
    cards: {},
  },
  'koteshwar-temple': {
    place: { en: 'Koteshwar', gu: 'કોટેશ્વર' }, lat: 23.68, lon: 68.55, near: 'Koteshwar, Gujarat',
    cards: {},
  },
  'mata-no-madh': {
    place: { en: 'Mata no Madh', gu: 'માતાનો મઢ' }, lat: 23.54, lon: 68.95, near: 'Mata no Madh, Gujarat',
    cards: {},
  },
  'zarwani-waterfall': {
    place: { en: 'Zarwani', gu: 'ઝરવાણી' }, lat: 21.81, lon: 73.7, near: 'Zarwani, Gujarat',
    cards: {},
  },
  'shoolpaneshwar-sanctuary': {
    place: { en: 'Rajpipla', gu: 'રાજપીપળા' }, lat: 21.87, lon: 73.5, near: 'Rajpipla, Gujarat',
    cards: {},
  },
  'dumas-beach': {
    place: { en: 'Dumas', gu: 'ડુમસ' }, lat: 21.08, lon: 72.71, near: 'Dumas, Surat, Gujarat',
    tagline: { en: 'Black sand, sea breeze and Surat snacks', gu: 'કાળી રેતી, દરિયાઈ પવન અને સુરતી નાસ્તા' },
    cards: {
      'Black-sand shoreline': '/images/destinations/dumas-beach/main-attractions/black-sand-shoreline.webp',
      'Dariya Ganesh Temple': img('dumas-att-ganesh-temple'),
      'Seafront walkway': '/images/destinations/dumas-beach/main-attractions/seafront-promenade.webp',
      'Local snack stalls': '/images/destinations/dumas-beach/main-attractions/local-snack-stalls.webp',
    },
  },
  saputara: {
    place: { en: 'Saputara', gu: 'સાપુતારા' }, lat: 20.575, lon: 73.748, near: 'Saputara, Gujarat',
    cards: { 'Saputara Lake': img('saputara-att-lake'), 'Gandhi': img('saputara-att-gandhi-shikhar'), 'Governor': img('saputara-att-governors-hill'), 'Sunrise Point': img('saputara-att-sunrise-point'), 'Sunset Point': img('saputara-att-sunset-point'), 'Table Point': img('saputara-att-table-point'), 'Artist': img('saputara-att-artist-village'), 'Saputara Museum': img('saputara-att-museum'), 'Step Garden': img('saputara-att-step-garden'), 'Rose Garden': img('saputara-att-rose-garden') },
  },
  'statue-of-unity': {
    place: { en: 'Ekta Nagar', gu: 'એકતા નગર' }, lat: 21.838, lon: 73.719, near: 'Ekta Nagar, Gujarat',
    cards: { 'Statue of Unity': img('statue-of-unity'), 'Valley of Flowers': img('statue-of-unity-valley-of-flowers'), 'Sardar Sarovar': img('statue-of-unity-sardar-sarovar-dam'), 'Jungle Safari': img('statue-of-unity-jungle-safari'), Cactus: img('statue-of-unity-cactus-garden'), 'Vishwa Van': img('statue-of-unity-vishwa-van') },
  },
  somnath: {
    place: { en: 'Somnath', gu: 'સોમનાથ' }, lat: 20.888, lon: 70.401, near: 'Somnath, Gujarat',
    cards: { 'Somnath Jyotirlinga': img('somnath'), 'Somnath Beach': img('somnath-sea-waves') },
  },
  'gir-national-park': {
    place: { en: 'Sasan Gir', gu: 'સાસણ ગીર' }, lat: 21.17, lon: 70.6, near: 'Sasan Gir, Gujarat',
    cards: { 'Gir Jungle Trail': img('gir-national-park-lion') },
  },
  'rann-of-kutch': {
    place: { en: 'Dhordo', gu: 'ધોરડો' }, lat: 23.82, lon: 69.54, near: 'Kutch, Gujarat',
    cards: { 'White Desert': img('rann-of-kutch'), 'Kalo Dungar': img('rann-kala-dungar-sunset'), 'Rann Utsav Tent': img('rann-moonlit-cultural-camp'), 'Sunset & Sunrise': img('rann-sunset-camel-ride') },
  },
  // Other destination pages. Weather is for the town named (approximate).
  'surat-city': { place: { en: 'Surat', gu: 'સુરત' }, lat: 21.17, lon: 72.83, near: 'Surat, Gujarat', cards: { 'Surat Castle': '/images/destinations/surat-city/main-attractions/surat-castle-old-fort.webp', 'Gopi Talav': '/images/destinations/surat-city/main-attractions/gopi-talav-and-lakefront.webp', 'Dutch': '/images/destinations/surat-city/main-attractions/dutch-and-armenian-cemeteries.webp', 'Chintamani': '/images/destinations/surat-city/main-attractions/chintamani-jain-temple.webp', 'Science Centre': '/images/destinations/surat-city/main-attractions/science-centre-surat-and-planetarium.webp', 'Sardar Vallabhbhai': '/images/destinations/surat-city/main-attractions/sardar-vallabhbhai-patel-museum-at-science-centre.webp', 'Tapi': '/images/destinations/surat-city/main-attractions/tapi-riverfront-and-cable-stayed-bridge.webp', 'Sarthana': '/images/destinations/surat-city/main-attractions/sarthana-nature-park.webp' } },
  'gira-waterfall': { place: { en: 'Waghai', gu: 'વઘઈ' }, lat: 20.77, lon: 73.5, near: 'Waghai, Gujarat', cards: { 'Gira Waterfall Viewpoint': img('gira-att-viewpoint'), 'Ambika': img('gira-att-ambika'), 'Tribal Bamboo': img('gira-att-bamboo'), 'Waghai Botanical': img('gira-att-garden'), 'Kilad': img('gira-att-kilad'), 'Waghai Narrow': img('gira-att-station') } },
  'dang-region': { place: { en: 'Ahwa', gu: 'આહવા' }, lat: 20.76, lon: 73.69, near: 'Ahwa, Gujarat', cards: { 'Saputara Hill': img('dang-att-saputara'), 'Shabari': img('dang-att-shabari-dham'), 'Don Hill': img('dang-att-don'), 'Vansda': img('dang-att-vansda'), 'Gira': img('dang-att-gira'), 'Purna': img('dang-att-purna'), 'Mahal': img('dang-att-mahal'), 'Girmal': img('dang-att-girmal') } },
  'wilson-hills': { place: { en: 'Dharampur', gu: 'ધરમપુર' }, lat: 20.54, lon: 73.18, near: 'Dharampur, Gujarat', cards: { 'Marble': img('wilson-att-chhatri'), 'Shankar': img('wilson-att-shankar'), 'Lady Wilson': img('wilson-att-museum'), 'Sunrise': img('wilson-att-sunrise'), 'Sunset': img('wilson-att-sunset'), 'Pangarbari': img('wilson-att-pangarbari') } },
  'tithal-beach': { place: { en: 'Valsad', gu: 'વલસાડ' }, lat: 20.61, lon: 72.93, near: 'Valsad, Gujarat', cards: {} },
  'ukai-dam': { place: { en: 'Ukai', gu: 'ઉકાઈ' }, lat: 21.25, lon: 73.59, near: 'Ukai, Gujarat', cards: {} },
  'kabirvad': { place: { en: 'Bharuch', gu: 'ભરૂચ' }, lat: 21.7, lon: 73.0, near: 'Bharuch, Gujarat', cards: {} },
  'dwarka': { place: { en: 'Dwarka', gu: 'દ્વારકા' }, lat: 22.24, lon: 68.97, near: 'Dwarka, Gujarat', cards: { Dwarkadhish: img('dwarka-temple-entrance') } },
  'bet-dwarka': { place: { en: 'Okha', gu: 'ઓખા' }, lat: 22.47, lon: 69.07, near: 'Okha, Gujarat', cards: {} },
  'nageshwar-jyotirlinga': { place: { en: 'Dwarka', gu: 'દ્વારકા' }, lat: 22.24, lon: 68.97, near: 'Dwarka, Gujarat', cards: {} },
  'rukmini-temple': { place: { en: 'Dwarka', gu: 'દ્વારકા' }, lat: 22.24, lon: 68.97, near: 'Dwarka, Gujarat', cards: {} },
  'kirti-mandir': { place: { en: 'Porbandar', gu: 'પોરબંદર' }, lat: 21.64, lon: 69.61, near: 'Porbandar, Gujarat', cards: {} },
  'adalaj-ni-vav': { place: { en: 'Adalaj', gu: 'અડાલજ' }, lat: 23.17, lon: 72.58, near: 'Adalaj, Gujarat', cards: {} },
  'watson-museum': { place: { en: 'Rajkot', gu: 'રાજકોટ' }, lat: 22.3, lon: 70.8, near: 'Rajkot, Gujarat', cards: {} },
  'marine-national-park': { place: { en: 'Jamnagar', gu: 'જામનગર' }, lat: 22.47, lon: 70.06, near: 'Jamnagar, Gujarat', cards: {} },
  'ambardi-safari-park': { place: { en: 'Dhari', gu: 'ધારી' }, lat: 21.33, lon: 71.02, near: 'Dhari, Gujarat', cards: {} },
  'sarangpur-swaminarayan-mandir': { place: { en: 'Botad', gu: 'બોટાદ' }, lat: 22.17, lon: 71.67, near: 'Botad, Gujarat', cards: {} },
  'morbi-heritage': { place: { en: 'Morbi', gu: 'મોરબી' }, lat: 22.82, lon: 70.84, near: 'Morbi, Gujarat', cards: {} },
  'little-rann-wild-ass-sanctuary': { place: { en: 'Dhrangadhra', gu: 'ધ્રાંગધ્રા' }, lat: 22.99, lon: 71.47, near: 'Dhrangadhra, Gujarat', cards: {} },
  'vansda-national-park': { place: { en: 'Vansda', gu: 'વાંસદા' }, lat: 20.75, lon: 73.36, near: 'Vansda, Gujarat', cards: {} },
  'padam-dungri-eco-tourism': { place: { en: 'Vyara', gu: 'વ્યારા' }, lat: 21.11, lon: 73.39, near: 'Vyara, Gujarat', cards: {} },
  'girmal-waterfall': { place: { en: 'Ahwa', gu: 'આહવા' }, lat: 20.76, lon: 73.69, near: 'Ahwa, Gujarat', cards: {} },
  'waghai-botanical-garden': { place: { en: 'Waghai', gu: 'વઘઈ' }, lat: 20.77, lon: 73.5, near: 'Waghai, Gujarat', cards: {} },
  'diu': { place: { en: 'Diu', gu: 'દીવ' }, lat: 20.71, lon: 70.99, near: 'Diu, Gujarat', cards: {} },
  'ahmedabad': { place: { en: 'Ahmedabad', gu: 'અમદાવાદ' }, lat: 23.02, lon: 72.57, near: 'Ahmedabad, Gujarat', cards: {} },
  'rani-ki-vav': { place: { en: 'Patan', gu: 'પાટણ' }, lat: 23.85, lon: 72.13, near: 'Patan, Gujarat', cards: {} },
  'modhera-sun-temple': { place: { en: 'Modhera', gu: 'મોઢેરા' }, lat: 23.58, lon: 72.13, near: 'Modhera, Gujarat', cards: {} },
  'champaner-pavagadh': { place: { en: 'Halol', gu: 'હાલોલ' }, lat: 22.5, lon: 73.47, near: 'Halol, Gujarat', cards: {} },
  'vadodara': { place: { en: 'Vadodara', gu: 'વડોદરા' }, lat: 22.31, lon: 73.18, near: 'Vadodara, Gujarat', cards: {} },
  'dholavira': { place: { en: 'Dholavira', gu: 'ધોળાવીરા' }, lat: 23.89, lon: 70.21, near: 'Dholavira, Gujarat', cards: {} },
  'junagadh-girnar': { place: { en: 'Junagadh', gu: 'જૂનાગઢ' }, lat: 21.52, lon: 70.46, near: 'Junagadh, Gujarat', cards: {} },
  'palitana': { place: { en: 'Palitana', gu: 'પાલીતાણા' }, lat: 21.52, lon: 71.82, near: 'Palitana, Gujarat', cards: {} },
  'purna-wildlife-sanctuary': { place: { en: 'Ahwa', gu: 'આહવા' }, lat: 20.76, lon: 73.69, near: 'Ahwa, Gujarat', cards: {} },
  'mahal-eco-campsite': { place: { en: 'Ahwa', gu: 'આહવા' }, lat: 20.76, lon: 73.69, near: 'Ahwa, Gujarat', cards: {} },
  'unai-hot-springs': { place: { en: 'Vansda', gu: 'વાંસદા' }, lat: 20.75, lon: 73.36, near: 'Vansda, Gujarat', cards: {} },
  'songadh-fort': { place: { en: 'Songadh', gu: 'સોનગઢ' }, lat: 21.17, lon: 73.56, near: 'Songadh, Gujarat', cards: {} },
  'lothal': { place: { en: 'Dholka', gu: 'ધોળકા' }, lat: 22.73, lon: 72.44, near: 'Dholka, Gujarat', cards: {} },
  'narayan-sarovar': { place: { en: 'Narayan Sarovar', gu: 'નારાયણ સરોવર' }, lat: 23.68, lon: 68.54, near: 'Narayan Sarovar, Gujarat', cards: {} },
  'madhavpur-ghed': { place: { en: 'Madhavpur', gu: 'માધવપુર' }, lat: 21.26, lon: 69.95, near: 'Madhavpur, Gujarat', cards: {} },
  'chorwad-beach': { place: { en: 'Chorwad', gu: 'ચોરવાડ' }, lat: 21.02, lon: 70.23, near: 'Chorwad, Gujarat', cards: {} },
  'parnera-hill': { place: { en: 'Valsad', gu: 'વલસાડ' }, lat: 20.61, lon: 72.93, near: 'Valsad, Gujarat', cards: {} },
  'prabhas-patan-museum': { place: { en: 'Somnath', gu: 'સોમનાથ' }, lat: 20.89, lon: 70.4, near: 'Somnath, Gujarat', cards: {} },
  'amul-dairy-museum': { place: { en: 'Anand', gu: 'આણંદ' }, lat: 22.56, lon: 72.95, near: 'Anand, Gujarat', cards: {} },
  'dakor-ranchhodraiji-temple': { place: { en: 'Dakor', gu: 'ડાકોર' }, lat: 22.75, lon: 73.15, near: 'Dakor, Gujarat', cards: {} },
  'ratanmahal-sloth-bear-sanctuary': { place: { en: 'Devgadh Baria', gu: 'દેવગઢ બારિયા' }, lat: 22.7, lon: 73.91, near: 'Devgadh Baria, Gujarat', cards: {} },
  'balaram-ambaji-wildlife-sanctuary': { place: { en: 'Palanpur', gu: 'પાલનપુર' }, lat: 24.17, lon: 72.43, near: 'Palanpur, Gujarat', cards: {} },
  'polo-forest': { place: { en: 'Vijaynagar', gu: 'વિજયનગર' }, lat: 23.99, lon: 73.34, near: 'Vijaynagar, Gujarat', cards: {} },
  'shamlaji-temple': { place: { en: 'Shamlaji', gu: 'શામળાજી' }, lat: 23.69, lon: 73.39, near: 'Shamlaji, Gujarat', cards: {} },
};

export const NEARBY_PHOTOS = {
  'Dumas Beach': '/images/destinations/dumas-beach/gallery/dumas-beach.png',
  'Navsari Town': img('navsari-city'),
  'Surat City Heritage': img('dumas-near-castle'),
  'Sneh Rashmi Botanical Garden': img('dumas-near-sneh'),
  'Suvali Beach': img('dumas-near-suvali'),
  'Hazira Port & Beach': img('dumas-near-hazira'),
  'Ubharat Beach': img('dumas-near-ubharat'),
  'Science Centre Surat': img('dumas-near-science'),
  'Chintamani Jain Temple': img('dumas-near-chintamani'),
  'Sarthana Nature Park': img('dumas-near-sarthana'),
  'Bardoli Town': img('dumas-near-bardoli'),
  'Gira Waterfall': img('gira-waterfall'),
  'Somnath Jyotirlinga Temple': img('somnath'),
  'Sasan Gir National Park': img('gir-national-park-lion'),
};
