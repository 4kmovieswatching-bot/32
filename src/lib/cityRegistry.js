// The City Explorer pages and how their saved stops are stored.
// Saved city stops now live in the shared browser trip store (lib/trip.js). The old per-city keys below
// are only read once, to move earlier saves across.
export const CITY_SLUGS = ['ahmedabad', 'anand', 'bharuch', 'bhavnagar', 'bhuj', 'dwarka', 'gandhidham', 'gandhinagar', 'godhra', 'jamnagar', 'amreli', 'botad', 'gondal', 'kalol', 'jetpur', 'junagadh', 'mahesana', 'morbi', 'nadiad', 'navsari', 'palanpur', 'porbandar', 'patan', 'rajkot', 'somnath', 'surat', 'surendranagar', 'vadodara', 'vapi', 'valsad'];

export const legacyKey = (slug) => `gujarat_travel_my_trip_${slug}_v1`;

// City data is loaded only when needed (legacy-key migration), so it is not part of every page.
const LOADERS = {
  ahmedabad: () => import('../data/ahmedabadData'),
  anand: () => import('../data/anandData'),
  bharuch: () => import('../data/bharuchData'),
  bhavnagar: () => import('../data/bhavnagarData'),
  bhuj: () => import('../data/bhujData'),
  dwarka: () => import('../data/dwarkaData'),
  gandhidham: () => import('../data/gandhidhamData'),
  gandhinagar: () => import('../data/gandhinagarData'),
  godhra: () => import('../data/godhraData'),
  jamnagar: () => import('../data/jamnagarData'),
  jetpur: () => import('../data/jetpurData'),
  kalol: () => import('../data/kalolData'),
  gondal: () => import('../data/gondalData'),
  botad: () => import('../data/botadData'),
  amreli: () => import('../data/amreliData'),
  junagadh: () => import('../data/junagadhData'),
  mahesana: () => import('../data/mahesanaData'),
  morbi: () => import('../data/morbiData'),
  nadiad: () => import('../data/nadiadData'),
  navsari: () => import('../data/navsariData'),
  palanpur: () => import('../data/palanpurData'),
  patan: () => import('../data/patanData'),
  porbandar: () => import('../data/porbandarData'),
  valsad: () => import('../data/valsadData'),
  vapi: () => import('../data/vapiData'),
  rajkot: () => import('../data/rajkotData'),
  somnath: () => import('../data/somnathData'),
  surat: () => import('../data/suratData'),
  surendranagar: () => import('../data/surendranagarData'),
  vadodara: () => import('../data/vadodaraData'),
};

export const loadCityData = (slug) => (LOADERS[slug] ? LOADERS[slug]() : Promise.resolve(null));
