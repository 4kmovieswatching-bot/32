'use client';

import Link from './L';
import { useLang } from '../lib/i18n';
import { Banner } from './ui';

// One entry per ready City Explorer. Add a new city here when its Explorer page exists.
export const CITIES = [
  {
    slug: 'surat',
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'સુરત એક્સપ્લોરર', en: 'Surat Explorer' },
    // AI-generated illustration (not a photograph). Replace with a real photo when available.
    image: { src: '/images/cities/surat/hero/surat-explorer-city.webp', alt: { gu: 'સુરત શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Surat city landmarks' }, w: 1200, h: 800, full: true },
    desc: { gu: 'સુરત પહેલી વાર જોનાર માટે માર્ગદર્શિકા: જૂનું સુરત, આધુનિક સુરત અને ડુમસ બીચ, વૈકલ્પિક પ્રકૃતિ દિવસ, ફૂડ અને શોપિંગ, અને બજેટ અંદાજ.', en: 'A guide to Surat for first-time visitors: old Surat heritage, modern Surat and Dumas Beach, an optional nature day, food and shopping, and a budget estimator.' },
  },
  {
    slug: 'ahmedabad',
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'અમદાવાદ એક્સપ્લોરર', en: 'Ahmedabad Explorer' },
    // AI-generated illustration (not a photograph). Replace with a real photo when available.
    image: { src: '/images/cities/ahmedabad/hero/ahmedabad-city.webp', alt: { gu: 'અમદાવાદ શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Ahmedabad city landmarks' }, w: 1200, h: 800, full: true },
    desc: { gu: 'અમદાવાદ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: જૂનું શહેર અને હેરિટેજ, સાબરમતી આશ્રમ અને કાંકરિયા, વૈકલ્પિક દિવસ, ફૂડ અને શોપિંગ, અને બજેટ અંદાજ.', en: 'A guide to Ahmedabad for first-time visitors: the old city and heritage, Sabarmati Ashram and Kankaria, an optional day, food and shopping, and a budget estimator.' },
  },
  {
    slug: 'vadodara',
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક પ્રવાસ દિવસ', en: '2 core days + 1 optional excursion day' },
    name: { gu: 'વડોદરા એક્સપ્લોરર', en: 'Vadodara Explorer' },
    // AI-generated illustration (not a photograph). Replace with a real photo when available.
    image: { src: '/images/cities/vadodara/hero/vadodara-city.webp', alt: { gu: 'વડોદરા શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Vadodara city landmarks' }, w: 1200, h: 800, full: true },
    desc: { gu: 'વડોદરા પહેલી વાર જોનાર માટે માર્ગદર્શિકા: લક્ષ્મી વિલાસ પેલેસ, સયાજી બાગ, સુરસાગર તળાવ, જૂના શહેરનો વારસો, વૈકલ્પિક ચાંપાનેર-પાવાગઢ પ્રવાસ, ફૂડ અને બજેટ અંદાજ.', en: 'A guide to Vadodara for first-time visitors: Laxmi Vilas Palace, Sayaji Baug, Sursagar Lake, old city heritage, an optional Champaner-Pavagadh excursion, food and a budget estimator.' },
  },
  {
    slug: 'porbandar',
    image: { src: '/images/cities/porbandar/hero/porbandar-city.webp', alt: { gu: 'પોરબંદર શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Porbandar city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'પોરબંદર એક્સપ્લોરર', en: 'Porbandar Explorer' },
    desc: { gu: 'કીર્તિ મંદિર, સુદામા મંદિર, દરિયાકિનારો અને નજીકનાં સ્થળોની માર્ગદર્શિકા.', en: 'A guide to Kirti Mandir, Sudama Mandir, the coast and nearby places.' },
  },
  {
    slug: 'valsad',
    image: { src: '/images/cities/valsad/hero/valsad-city.webp', alt: { gu: 'વલસાડ શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Valsad city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'વલસાડ એક્સપ્લોરર', en: 'Valsad Explorer' },
    desc: { gu: 'તીથલ બીચ, પારનેરા, વિલ્સન હિલ અને ઉદવાડાની માર્ગદર્શિકા.', en: 'A guide to Tithal Beach, Parnera Hill, Wilson Hill and Udvada.' },
  },
  {
    slug: 'vapi',
    image: { src: '/images/cities/vapi/hero/vapi-city.webp', alt: { gu: 'વાપી શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Vapi city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'વાપી એક્સપ્લોરર', en: 'Vapi Explorer' },
    desc: { gu: 'વાપી બજાર, દમણ, સેલવાસ અને નજીકનાં સ્થળોની માર્ગદર્શિકા.', en: 'A guide to Vapi, Daman, Silvassa and nearby places.' },
  },
  {
    slug: 'rajkot',
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ + દિવસના પ્રવાસ', en: '2 core days + 1 optional day + day trips' },
    name: { gu: 'રાજકોટ એક્સપ્લોરર', en: 'Rajkot Explorer' },
    // AI-generated illustration (not a photograph). Replace with a real photo when available.
    image: { src: '/images/cities/rajkot/hero/rajkot-city.webp', alt: { gu: 'રાજકોટ શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Rajkot city landmarks' }, w: 1200, h: 800, full: true },
    desc: { gu: 'રાજકોટ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: કબા ગાંધીનો ડેલો, વોટસન મ્યુઝિયમ, રીજનલ સાયન્સ સેન્ટર, રોટરી ડોલ્સ મ્યુઝિયમ અને ગોંડલ-વીરપુર જેવા વૈકલ્પિક પ્રવાસ.', en: 'A first-time visitor guide to Rajkot: Kaba Gandhi No Delo, Watson Museum, Regional Science Centre, Rotary Dolls Museum and optional day trips such as Gondal and Virpur.' },
  },
  {
    slug: 'jamnagar',
    image: { src: '/images/cities/jamnagar/hero/jamnagar2-city.webp', alt: { gu: 'જામનગર શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Jamnagar city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + અલગ વન્યજીવ પ્રવાસ', en: '2 core days + separate wildlife excursions' },
    name: { gu: 'જામનગર એક્સપ્લોરર', en: 'Jamnagar Explorer' },
    desc: { gu: 'જામનગર પહેલી વાર જોનાર માટે માર્ગદર્શિકા: લાખોટા તળાવ અને મ્યુઝિયમ, બાલા હનુમાન મંદિર, ખંભાળિયા ગેટ અને ખીજડીયા-મરીન નેશનલ પાર્કના વૈકલ્પિક પ્રવાસ.', en: 'A first-time visitor guide to Jamnagar: Lakhota Lake and Museum, Bala Hanuman Temple, Khambhalia Gate and optional Khijadiya and Marine National Park trips.' },
  },
  {
    slug: 'bhavnagar',
    image: { src: '/images/cities/bhavnagar/hero/bhavnagar-city.webp', alt: { gu: 'ભાવનગર શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Bhavnagar city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 2 અલગ પ્રવાસ દિવસ', en: '2 core days + 2 separate excursion days' },
    name: { gu: 'ભાવનગર એક્સપ્લોરર', en: 'Bhavnagar Explorer' },
    desc: { gu: 'ભાવનગર પહેલી વાર જોનાર માટે માર્ગદર્શિકા: શહેરના હેરિટેજ સ્થળો અને વેળાવદર તથા પાલીતાણાના અલગ પ્રવાસ.', en: 'A first-time visitor guide to Bhavnagar: city heritage stops and separate Velavadar and Palitana excursions.' },
  },
  {
    slug: 'gandhinagar',
    image: { src: '/images/cities/gandhinagar/hero/gandhinagar-city.webp', alt: { gu: 'ગાંધીનગર શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Gandhinagar city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'ગાંધીનગર એક્સપ્લોરર', en: 'Gandhinagar Explorer' },
    desc: { gu: 'ગાંધીનગર પહેલી વાર જોનાર માટે માર્ગદર્શિકા: BAPS અક્ષરધામ, દાંડી કુટીર, ઇન્દ્રોડા નેચર પાર્ક, અડાલજની વાવ અને સંત સરોવર ડેમ.', en: 'A first-time visitor guide to Gandhinagar: BAPS Akshardham, Dandi Kutir, Indroda Nature Park, Adalaj Ni Vav and Sant Sarovar Dam.' },
  },
  {
    slug: 'somnath',
    image: { src: '/images/cities/somnath/hero/somnath-city.webp', alt: { gu: 'સોમનાથ – વેરાવળ શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Somnath – Veraval city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'સોમનાથ – વેરાવળ એક્સપ્લોરર', en: 'Somnath – Veraval Explorer' },
    desc: { gu: 'સોમનાથ – વેરાવળ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: સોમનાથ મહાદેવ મંદિર, ત્રિવેણી સંગમ, ભાલકા તીર્થ પ્રભાસ પાટણ મ્યુઝિયમ, વેરાવળ બીચ અને ચોરવાડ.', en: 'A first-time visitor guide to Somnath and Veraval: Somnath Mandir, Triveni Sangam, Bhalka Tirth, Prabhas Patan Museum, Veraval Beach and Chorwad.' },
  },
  {
    slug: 'junagadh',
    image: { src: '/images/cities/junagadh/hero/junagadh-city.webp', alt: { gu: 'જૂનાગઢ શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Junagadh city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'જૂનાગઢ એક્સપ્લોરર', en: 'Junagadh Explorer' },
    desc: { gu: 'જૂનાગઢ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: ઉપરકોટ કિલ્લો, અશોક શિલાલેખ, મહાબત મકબરો અને ગિરનાર.', en: 'A first-time visitor guide to Junagadh: Uparkot Fort, Ashoka Rock Edicts, Mahabat Maqbara and Girnar.' },
  },
  {
    slug: 'anand',
    image: { src: '/images/cities/anand/hero/anand-city.webp', alt: { gu: 'આણંદ શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Anand city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + જિલ્લા પ્રવાસ', en: '2 core days + district excursions' },
    name: { gu: 'આણંદ એક્સપ્લોરર', en: 'Anand Explorer' },
    desc: { gu: 'આણંદ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: ડેરી મ્યુઝિયમ અને અમૂલ ડેરી, કરમસદમાં સરદાર પટેલ સ્મારક અને સરદાર હાઉસ, BAPS મંદિર અને જિલ્લા પ્રવાસ.', en: 'A first-time visitor guide to Anand: Dairy Museum and Amul Dairy, Sardar Patel memorial and Sardar House in Karamsad, BAPS temple and district excursions.' },
  },
  {
    slug: 'dwarka',
    image: { src: '/images/cities/dwarka/hero/dwarka-city.webp', alt: { gu: 'દ્વારકા શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Dwarka city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'દ્વારકા એક્સપ્લોરર', en: 'Dwarka Explorer' },
    desc: { gu: 'દ્વારકા પહેલી વાર જોનાર માટે માર્ગદર્શિકા: જગત મંદિર, ગોમતી ઘાટ, નાગેશ્વર અને બેટ દ્વારકા.', en: 'A first-time visitor guide to Dwarka: Jagat Mandir, Gomti Ghat, Nageshwar and Bet Dwarka.' },
  },
  {
    slug: 'jetpur',
    image: { src: '/images/cities/jetpur/hero/jetpur-city.webp', alt: { gu: 'જેતપુર શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Jetpur city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'જેતપુર એક્સપ્લોરર', en: 'Jetpur Explorer' },
    desc: { gu: 'જેતપુરના મંદિરો, કાપડ વારસો અને નજીકનાં સ્થળોની માર્ગદર્શિકા.', en: 'A guide to Jetpur temples, textile heritage and nearby places.' },
  },
  {
    slug: 'kalol',
    image: { src: '/images/cities/kalol/hero/kalol-city.webp', alt: { gu: 'કલોલ શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Kalol city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 અલગ પ્રવાસ', en: '2 core days + 1 separate excursion' },
    name: { gu: 'કલોલ એક્સપ્લોરર', en: 'Kalol Explorer' },
    desc: { gu: 'કલોલ, અડાલજ અને ગાંધીનગરનાં સ્થળોની માર્ગદર્શિકા.', en: 'A guide to Kalol, Adalaj and Gandhinagar places.' },
  },
  {
    slug: 'gondal',
    image: { src: '/images/cities/gondal/hero/gondal-city.webp', alt: { gu: 'ગોંડલ શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Gondal city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 તાલુકા પ્રવાસ', en: '2 core days + 1 taluka excursion' },
    name: { gu: 'ગોંડલ એક્સપ્લોરર', en: 'Gondal Explorer' },
    desc: { gu: 'ગોંડલના મહેલો, મંદિરો અને નજીકનાં સ્થળોની માર્ગદર્શિકા.', en: 'A guide to Gondal palaces, temples and nearby places.' },
  },
  {
    slug: 'botad',
    image: { src: '/images/cities/botad/hero/botad-city.webp', alt: { gu: 'બોટાદ શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Botad city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 અલગ પ્રવાસ', en: '2 core days + 1 separate excursion' },
    name: { gu: 'બોટાદ એક્સપ્લોરર', en: 'Botad Explorer' },
    desc: { gu: 'સાળંગપુર, ગઢડા અને કુંડળધામની માર્ગદર્શિકા.', en: 'A guide to Salangpur, Gadhada and Kundaldham.' },
  },
  {
    slug: 'amreli',
    image: { src: '/images/cities/amreli/hero/amreli-city.webp', alt: { gu: 'અમરેલી શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Amreli city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 અલગ પ્રવાસ', en: '2 core days + 1 coastal excursion' },
    name: { gu: 'અમરેલી એક્સપ્લોરર', en: 'Amreli Explorer' },
    desc: { gu: 'અમરેલી શહેર અને જિલ્લાના સ્થળોની માર્ગદર્શિકા.', en: 'A guide to Amreli city and district places.' },
  },
  {
    slug: 'morbi',
    image: { src: '/images/cities/morbi/hero/morbi-city.webp', alt: { gu: 'મોરબી શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Morbi city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'મોરબી એક્સપ્લોરર', en: 'Morbi Explorer' },
    desc: { gu: 'મોરબી પહેલી વાર જોનાર માટે માર્ગદર્શિકા: નહેરુ ગેટ, ગ્રીન ચોક, મણિ મંદિર, કુબેર વાવ અને વાંકાનેર/માટેલ પ્રવાસ.', en: 'A first-time visitor guide to Morbi: Nehru Gate, Green Chowk, Mani Mandir, Kuber Vav and Wankaner/Matel excursions.' },
  },
  {
    slug: 'navsari',
    image: { src: '/images/cities/navsari/hero/navsari-city.webp', alt: { gu: 'નવસારી શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Navsari city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 3 અલગ પ્રવાસ', en: '2 core days + 3 separate excursions' },
    name: { gu: 'નવસારી એક્સપ્લોરર', en: 'Navsari Explorer' },
    desc: { gu: 'નવસારી પહેલી વાર જોનાર માટે માર્ગદર્શિકા: જે.એન. ટાટા જન્મસ્થળ, દાંડી સ્મારક, ઉનાઈ અને વાંસદા.', en: 'A first-time visitor guide to Navsari: J.N. Tata Birthplace, Dandi memorial, Unai and Vansda.' },
  },
  {
    slug: 'nadiad',
    image: { src: '/images/cities/nadiad/hero/nadiad-city.webp', alt: { gu: 'નડિયાદ શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Nadiad city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + જિલ્લા પ્રવાસ', en: '2 core days + district excursions' },
    name: { gu: 'નડિયાદ એક્સપ્લોરર', en: 'Nadiad Explorer' },
    desc: { gu: 'નડિયાદ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: સંતરામ મંદિર, ઐતિહાસિક સ્થળો અને ખેડા જિલ્લા પ્રવાસ.', en: 'A first-time visitor guide to Nadiad: Santram Mandir, historic sites and Kheda district excursions.' },
  },
  {
    slug: 'bhuj',
    image: { src: '/images/cities/bhuj/hero/bhuj-city.webp', alt: { gu: 'ભુજ શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Bhuj city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 કચ્છ પ્રવાસ દિવસ', en: '2 core days + 1 Kutch excursion day' },
    name: { gu: 'ભુજ એક્સપ્લોરર', en: 'Bhuj Explorer' },
    desc: { gu: 'ભુજ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: આયના મહેલ, પ્રાગ મહેલ, કચ્છ મ્યુઝિયમ, સ્મૃતિવન અને સાયન્સ સેન્ટર.', en: 'A first-time visitor guide to Bhuj: Aina Mahal, Prag Mahal, Kutch Museum, Smritivan and the Science Centre.' },
  },
  {
    slug: 'gandhidham',
    image: { src: '/images/cities/gandhidham/hero/gandhidham-city.webp', alt: { gu: 'ગાંધીધામ શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Gandhidham city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'ગાંધીધામ એક્સપ્લોરર', en: 'Gandhidham Explorer' },
    desc: { gu: 'ગાંધીધામ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: ગાંધી સમાધિ, પૂર્ણેશ્વર મહાદેવ અને કચ્છ પ્રવાસ.', en: 'A first-time visitor guide to Gandhidham: Gandhi Samadhi, Purneshwar Mahadev and Kutch excursions.' },
  },
  {
    slug: 'bharuch',
    image: { src: '/images/cities/bharuch/hero/bharuch-city.webp', alt: { gu: 'ભરૂચ શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Bharuch city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 નદી પ્રવાસ દિવસ', en: '2 core days + 1 river excursion day' },
    name: { gu: 'ભરૂચ એક્સપ્લોરર', en: 'Bharuch Explorer' },
    desc: { gu: 'ભરૂચ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: ભરૂચ કિલ્લો, જામા મસ્જિદ, નર્મદા ઘાટ, BAPS મંદિર અને કબીરવડ.', en: 'A first-time visitor guide to Bharuch: Bharuch Fort, Jama Masjid, the Narmada ghat, BAPS Mandir and Kabirvad.' },
  },
  {
    slug: 'godhra',
    image: { src: '/images/cities/godhra/hero/godhra-city.webp', alt: { gu: 'ગોધરા શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Godhra city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 પાવાગઢ પ્રવાસ દિવસ', en: '2 core days + 1 Pavagadh excursion day' },
    name: { gu: 'ગોધરા એક્સપ્લોરર', en: 'Godhra Explorer' },
    desc: { gu: 'ગોધરા પહેલી વાર જોનાર માટે માર્ગદર્શિકા: રામસાગર તળાવ, મંદિરો, તુવા ગરમ પાણી કુંડ અને ચાંપાનેર–પાવાગઢ.', en: 'A first-time visitor guide to Godhra: Ram Sagar Lake, temples, Tuwa Garam Pani Kund and Champaner–Pavagadh.' },
  },
  {
    slug: 'palanpur',
    image: { src: '/images/cities/palanpur/hero/palanpur-city.webp', alt: { gu: 'પાલનપુર શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Palanpur city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 અંબાજી પ્રવાસ દિવસ', en: '2 core days + 1 Ambaji excursion day' },
    name: { gu: 'પાલનપુર એક્સપ્લોરર', en: 'Palanpur Explorer' },
    desc: { gu: 'પાલનપુર પહેલી વાર જોનાર માટે માર્ગદર્શિકા: કીર્તિ સ્તંભ, જેસોર રીંછ અભયારણ્ય, બલરામ પેલેસ, અંબાજી અને ગબ્બર.', en: 'A first-time visitor guide to Palanpur: Kirti Stambh, Jessore Sloth Bear Sanctuary, Balaram Palace, Ambaji and Gabbar.' },
  },
  {
    slug: 'mahesana',
    image: { src: '/images/cities/mahesana/hero/mahesana-city.webp', alt: { gu: 'મહેસાણા શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Mahesana city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 પ્રવાસ દિવસ', en: '2 core days + 1 excursion day' },
    name: { gu: 'મહેસાણા એક્સપ્લોરર', en: 'Mahesana Explorer' },
    desc: { gu: 'મહેસાણા પહેલી વાર જોનાર માટે માર્ગદર્શિકા: રાજમહેલ, થોળ, બહુચરાજી, મોઢેરા અને તારંગા. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Mahesana: Rajmahal, Thol, Bahucharaji, Modhera and Taranga. Details not on an official page are shown as Verification Pending.' },
  },
  {
    slug: 'patan',
    image: { src: '/images/cities/patan/hero/patan-city.webp', alt: { gu: 'પાટણ શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Patan city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 પ્રવાસ દિવસ', en: '2 core days + 1 excursion day' },
    name: { gu: 'પાટણ એક્સપ્લોરર', en: 'Patan Explorer' },
    desc: { gu: 'પાટણ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: રાણી કી વાવ, પટોળા, સહસ્ત્રલિંગ તળાવ, મોઢેરા અને સિદ્ધપુર. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Patan: Rani ki Vav, Patola, Sahasralinga Talav, Modhera and Sidhpur. Details not on an official page are shown as Verification Pending.' },
  },
  {
    slug: 'surendranagar',
    image: { src: '/images/cities/surendranagar/hero/surendranagar-city.webp', alt: { gu: 'સુરેન્દ્રનગર શહેરનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Surendranagar city landmarks' }, w: 1200, h: 800, full: true },
    days: { gu: '2 મુખ્ય દિવસ + 1 પ્રવાસ દિવસ', en: '2 core days + 1 excursion day' },
    name: { gu: 'સુરેન્દ્રનગર એક્સપ્લોરર', en: 'Surendranagar Explorer' },
    desc: { gu: 'સુરેન્દ્રનગર પહેલી વાર જોનાર માટે માર્ગદર્શિકા: વઢવાણનો વારસો, મંદિરો, ચોટીલા અને તરણેતર. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Surendranagar: Wadhwan heritage, temples, Chotila and Tarnetar. Details not on an official page are shown as Verification Pending.' },
  },
];

// Home page shows only these; /cities shows every city.
const HOME_CITY_SLUGS = ['ahmedabad', 'surat', 'vadodara', 'rajkot', 'bhavnagar', 'jamnagar', 'junagadh', 'gandhinagar', 'somnath', 'dwarka'];
export const HOME_CITIES = HOME_CITY_SLUGS.map((s) => CITIES.find((c) => c.slug === s));

const SR_ONLY = { position: 'absolute', width: 1, height: 1, margin: -1, padding: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 };

export function CityCards({ list = CITIES, imageOnly = false }) {
  const { t, tx, lp } = useLang();
  return (
    <ul className="grid plans-grid">
      {list.map((c) => (imageOnly && c.image ? (
        <li className="card go city-card" key={c.slug} style={{ padding: 8 }}>
          <Link href={lp('/' + c.slug)}>
            <img src={c.image.src} alt={tx(c.name)} width={c.image.w} height={c.image.h} loading="lazy" style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: c.image.full ? '3 / 2' : '16 / 9', objectFit: 'cover', borderRadius: 10 }} />
          </Link>
        </li>
      ) : (
        <li className="card go city-card" key={c.slug}>
          {c.image ? (
            <figure style={{ margin: '0 0 12px' }}>
              <img src={c.image.src} alt={tx(c.image.alt)} width={c.image.w} height={c.image.h} loading="lazy" style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: c.image.full ? '3 / 2' : '16 / 9', objectFit: 'cover', borderRadius: 10 }} />
            </figure>
          ) : null}
          <span className="dist">{tx(c.days)}</span>
          {/* The English name is already drawn on the card image, so it is hidden visually there but kept for screen readers and search. */}
          <h3 style={c.image && tx({ en: true, gu: false }) ? SR_ONLY : undefined}>{tx(c.name)}</h3>
          <p>{tx(c.desc)}</p>
          <Link href={lp('/' + c.slug)}>
            <b>{t('viewPlan')} →</b>
          </Link>
        </li>
      )))}
    </ul>
  );
}

export function CitiesPage() {
  const { tx } = useLang();
  return (
    <>
      <Banner
        title={tx({ gu: 'શહેર પ્રમાણે એક્સપ્લોર', en: 'Explore by City' })}
        subtitle={tx({ gu: 'શહેર પસંદ કરો અને દિવસ પ્રમાણે ફરવાનો કાર્યક્રમ, ફૂડ અને બજેટ અંદાજ જુઓ.', en: 'Pick a city to see a day-wise itinerary, local food and a budget estimate.' })}
      />
      <div className="wrap pg-plans" style={{ padding: '30px 16px' }}>
        <CityCards />
        <p className="note">{tx({ gu: 'ટિકિટ દર અને સમય મુલાકાત પહેલાં સ્થળ પર ખાતરી કરો.', en: 'Confirm ticket rates and timings locally before you visit.' })}</p>
      </div>
    </>
  );
}

// A short link from a destination / district page to the matching City Explorer.
const CITY_OF = {
  // destination pages (only places that the City Explorer itself covers)
  'surat-city': ['surat'], ahmedabad: ['ahmedabad'], vadodara: ['vadodara'],
  'adalaj-ni-vav': ['gandhinagar'], 'amul-dairy-museum': ['anand'], 'dakor-ranchhodraiji-temple': ['nadiad'],
  palitana: ['bhavnagar'], dholavira: ['bhuj'], 'narayan-sarovar': ['bhuj'], 'rann-of-kutch': ['bhuj'],
  'marine-national-park': ['jamnagar'], 'watson-museum': ['rajkot'], 'morbi-heritage': ['morbi'],
  dwarka: ['dwarka'], 'bet-dwarka': ['dwarka'], somnath: ['somnath'], 'prabhas-patan-museum': ['somnath'],
  'junagadh-girnar': ['junagadh'],
  'modhera-sun-temple': ['mahesana', 'patan'], 'little-rann-wild-ass-sanctuary': ['surendranagar'], 'rani-ki-vav': ['patan'], 'champaner-pavagadh': ['godhra'], 'ratanmahal-sloth-bear-sanctuary': ['godhra'], kabirvad: ['bharuch'],
  'kirti-mandir': ['porbandar'], porbandar: ['porbandar'],
  valsad: ['valsad'], 'tithal-beach': ['valsad'], 'wilson-hills': ['valsad'], 'parnera-hill': ['valsad'],
  vapi: ['vapi'], 
  veraval: ['somnath'],
  // district pages
  surat: ['surat'], anand: ['anand'], bhavnagar: ['bhavnagar'], jamnagar: ['jamnagar'], botad: ['botad'],
  amreli: ['amreli'],
  rajkot: ['rajkot', 'jetpur', 'gondal'],
  morbi: ['morbi'], junagadh: ['junagadh'], gandhinagar: ['gandhinagar', 'kalol'], navsari: ['navsari'], kheda: ['nadiad'],
  'devbhumi-dwarka': ['dwarka'], 'gir-somnath': ['somnath'], bharuch: ['bharuch'], panchmahal: ['godhra'], banaskantha: ['palanpur'], mehsana: ['mahesana'], surendranagar: ['surendranagar'], patan: ['patan'], kutch: ['bhuj', 'gandhidham'],
};

export function CityGuideLink({ slug }) {
  const { tx } = useLang();
  const cities = (CITY_OF[slug] || []).map((c) => CITIES.find((x) => x.slug === c)).filter(Boolean);
  if (!cities.length) return null;
  return (
    <p style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      {cities.map((c) => (
        <Link key={c.slug} className="btn out" href={'/' + c.slug}>
          {tx({ gu: 'સિટી ગાઇડ: ', en: 'City guide: ' })}{tx(c.name)} →
        </Link>
      ))}
    </p>
  );
}
