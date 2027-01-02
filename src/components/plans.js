'use client';

import { useEffect, useState } from 'react';
// Trip plans (list + detail), category pages and the destinations list.
import Link from './L';
import { useLang } from '../lib/i18n';
import { soon, weekendFrom } from '../data/extra';
import { SoonCard } from './extra';
import { tp, planRoute, circuitRoute, mapsSearch, inr } from '../lib/format';
import { suratBudget } from '../lib/budget';
import { useTrip } from '../lib/trip';
import { planCards, PLAN_REGIONS } from '../data/plan-cards';
import { AlertTriangle, Check, MapPin, Plus } from 'lucide-react';
import { destPath, paths, planPath } from '../lib/paths';
import { destinations, getDestination } from '../data/destinations';
import { tripPlans, getTripPlan } from '../data/trip-plans';
import { cats } from '../data/home';
import { Badge, Banner, DestCard, Section, Note } from './ui';
import { IMG, CARD_IMG, thumb } from '../lib/images';

export function DestinationsPage() {
  const { t } = useLang();
  return (
    <>
      <Banner title={t('destPageTitle')} subtitle={t('destPageSub')} />
      <div className="wrap" style={{ padding: '30px 16px' }}>
        <ul className="grid destinations-grid">
          {destinations.map((d) => (
            <DestCard key={d.slug} d={d} alignDetail />
          ))}
        </ul>
      </div>
    </>
  );
}

export function CategoryPage({ id }) {
  const { t, tx } = useLang();
  const c = cats.find((x) => x.id === id);
  const [city, setCity] = useState('surat');
  if (!c || !c.slugs) return null;
  const from = weekendFrom.find((w) => w.id === city);
  const list = id === 'weekend' ? from.places : [...c.slugs, ...(soon[id] || [])];
  return (
    <>
      <Banner title={tx(c.label)} />
      <div className="wrap" style={{ padding: '30px 16px' }}>
        {id === 'weekend' ? (
          <label className="form" style={{ marginBottom: 18 }}>
            {tx({ en: 'Where are you starting from?', gu: 'તમે ક્યાંથી નીકળશો?' })}
            <select value={city} onChange={(e) => setCity(e.target.value)}>
              {weekendFrom.map((w) => (
                <option key={w.id} value={w.id}>{tx(w.name)}</option>
              ))}
            </select>
          </label>
        ) : null}
        <ul className="grid">
          {list.map((s) => {
            if (typeof s !== 'string') return <SoonCard key={s.en} name={s} map={id === 'weekend'} />;
            const d = getDestination(s);
            return d ? <DestCard key={s} d={d} /> : null;
          })}
        </ul>
        {id === 'weekend' ? <p className="note">{t('suggestNote')}</p> : null}
      </div>
    </>
  );
}

const PLAN_NAMES = {
  'saputara-weekend': { gu: 'સાપુતારા વીકએન્ડ', en: 'Saputara weekend' },
  'dang-circuit': { gu: 'ડાંગ', en: 'Dang' },
};

// Reuse the site's existing category photography when a route has no mapped place hero.
const REGION_HERO_IMAGES = {
  south: 'cat-weekend',
  central: 'cat-heritage',
  north: 'cat-heritage',
  saurashtra: 'cat-spiritual',
  kutch: 'cat-road-trips',
};

function PlanCard({ c }) {
  const { t, tx } = useLang();
  const { has, toggle } = useTrip();
  const ds = c.stops.map((s) => getDestination(s)).filter(Boolean);
  const [open, setOpen] = useState(false);
  const label = PLAN_REGIONS.find((r) => r.id === c.region)?.label;
  const detail = c.detail ? getTripPlan(c.detail) : null;
  const route = tx(c.route).join(' → ');
  const name = PLAN_NAMES[c.id];
  const title = detail?.title ? tx(detail.title) : name ? tx(name) : route;
  const summary = detail?.summary ? tx(detail.summary) : '';
  const hero = ds.map((d) => thumb(IMG[CARD_IMG[d.slug] || d.slug])).find(Boolean) || thumb(IMG[REGION_HERO_IMAGES[c.region]]);
  const allIn = ds.length > 0 && ds.every((d) => has(d.slug));
  const addAll = () => ds.forEach((d) => toggle(d.slug, true));
  const hasGir = c.stops.includes('gir-national-park');
  const duration = detail?.days
    ? tx({ gu: `${detail.days} દિવસ`, en: `${detail.days} ${detail.days === 1 ? 'day' : 'days'}` })
    : null;
  return (
    <li className="card go plan-card">
      <div className="pc-hero" aria-hidden="true" style={hero ? { backgroundImage: `linear-gradient(180deg, rgba(5,18,38,.06) 12%, rgba(5,18,38,.76) 100%), url("${hero}")` } : undefined}>
        <span className="pc-region">{label ? tx(label) : ''}</span>
        <span className="pc-hero-meta">
          {duration ? <span>{duration}</span> : null}
          <span>{tx({ gu: `${ds.length} સ્થળો`, en: `${ds.length} places` })}</span>
        </span>
      </div>
      <div className="pc-card-body">
        <p className="pc-plan-type">
          {detail
            ? tx({ gu: 'વિગતવાર દિવસવાર પ્રવાસ', en: 'Detailed day-by-day itinerary' })
            : tx({ gu: 'સૂચિત પ્રાદેશિક રૂટ', en: 'Suggested regional route' })}
        </p>
        <h3>
          {detail ? <Link href={planPath(c.detail)}>{title}</Link> : title}
        </h3>
        {summary ? <p className="pc-summary">{summary}</p> : null}
        <p className="pc-route">{route}</p>
        {c.warn ? <p className="pc-warn"><AlertTriangle size={15} aria-hidden="true" /> <span>{tx(c.warn)}</span></p> : null}
        {c.price ? <p className="pc-price">{tx(c.price)}</p> : null}
        <div className="pc-actions">
          {detail ? (
            <Link className="btn pc-primary" href={planPath(c.detail)}>{tx({ gu: 'પૂર્ણ પ્લાન જુઓ', en: 'View full plan' })} →</Link>
          ) : (
            <a className="btn pc-primary" target="_blank" rel="noopener noreferrer" href={circuitRoute(ds.map((d) => d.mapsQuery))}>
              {tx({ gu: 'રૂટ જુઓ', en: 'View route' })} →
            </a>
          )}
          <a className="btn out" target="_blank" rel="noopener noreferrer" href={circuitRoute(ds.map((d) => d.mapsQuery))}>
            <MapPin size={15} aria-hidden="true" /> {tx({ gu: 'નકશો', en: 'Map' })}
          </a>
          <button type="button" className="btn out" onClick={addAll} disabled={allIn} aria-live="polite">
            {allIn ? <Check size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />} {allIn ? tx({ gu: 'ઉમેર્યું', en: 'Added' }) : tx({ gu: 'કસ્ટમ ટ્રિપમાં ઉમેરો', en: 'Add to Custom Trip Builder' })}
          </button>
        </div>
        <button
          type="button"
          className="pc-src-btn"
          aria-expanded={open}
          aria-controls={`plan-sources-${c.id}`}
          onClick={() => setOpen(!open)}
        >
          {tx({ gu: 'સ્થળો અને સ્ત્રોતો', en: 'Places & sources' })}
        </button>
        {open ? (
          <div className="pc-src" id={`plan-sources-${c.id}`}>
            <span>{tx({ gu: 'દરેક સ્થળ પેજ પર સત્તાવાર સ્ત્રોત અને છેલ્લી તપાસની તારીખ છે:', en: 'Each place page shows its official sources and last-checked date:' })}</span>
            <ul>
              {ds.map((d) => (
                <li key={d.slug}><Link href={destPath(d.slug)}>{tp(tx(d.name))}</Link></li>
              ))}
              {hasGir ? (
                <li><a href="https://girlion.gujarat.gov.in" target="_blank" rel="noopener noreferrer">girlion.gujarat.gov.in</a> ({tx({ gu: 'ગીર વન વિભાગ, સત્તાવાર', en: 'Gir forest department, official' })})</li>
              ) : null}
            </ul>
          </div>
        ) : null}
      </div>
    </li>
  );
}

export function PlansPage() {
  const { t, tx } = useLang();
  const [region, setRegion] = useState('all');
  const plansHeroImage = thumb(IMG[CARD_IMG['statue-of-unity'] || 'statue-of-unity']) || thumb(IMG[REGION_HERO_IMAGES.south]);
  const plansHeroStyle = plansHeroImage
    ? { backgroundImage: `linear-gradient(90deg, rgba(9,24,43,.92) 0%, rgba(9,24,43,.76) 48%, rgba(9,24,43,.28) 100%), url("${plansHeroImage}")` }
    : undefined;
  const [search, setSearch] = useState('');
  const list = region === 'all' ? planCards : planCards.filter((c) => c.region === region);
  const term = search.trim().toLocaleLowerCase();
  const visible = term ? list.filter((c) => {
    const detail = c.detail ? getTripPlan(c.detail) : null;
    const regionLabel = PLAN_REGIONS.find((r) => r.id === c.region)?.label;
    const searchable = [
      tx(c.route).join(' '),
      detail?.title ? tx(detail.title) : '',
      detail?.summary ? tx(detail.summary) : '',
      regionLabel ? tx(regionLabel) : '',
    ].join(' ').toLocaleLowerCase();
    return searchable.includes(term);
  }) : list;
  return (
    <>
      <section className="plans-luxury-hero" style={plansHeroStyle} aria-labelledby="plans-luxury-title">
        <div className="plans-luxury-inner">
          <div className="plans-luxury-copy">
            <span className="plans-eyebrow">{tx({ gu: 'ગુજરાતની ક્યુરેટેડ મુસાફરી', en: 'CURATED JOURNEYS THROUGH GUJARAT' })}</span>
            <h1 id="plans-luxury-title">{tx({ gu: 'ગુજરાતને અનુભવો, તમારી રીતે.', en: 'Discover Gujarat, beautifully.' })}</h1>
            <p>{tx({ gu: 'વિચારપૂર્વક તૈયાર કરેલા રૂટ, યાદગાર સ્થળો અને સરળ ટ્રિપ પ્લાનિંગ—તમારી આગામી સફર અહીંથી શરૂ થાય છે.', en: 'Thoughtfully curated routes, remarkable places and effortless trip planning—your next Gujarat escape starts here.' })}</p>
            <a className="plans-hero-cta" href="#trip-routes">{tx({ gu: 'પ્રવાસના પ્લાન જુઓ', en: 'Explore trip plans' })} <span aria-hidden="true">↗</span></a>
          </div>
          <aside className="plans-concierge-card" aria-label={tx({ gu: 'ટ્રિપ પ્લાનની માહિતી', en: 'Trip planning highlights' })}>
            <span className="plans-concierge-kicker">{tx({ gu: 'તમારી આગામી સફર', en: 'THE JOURNEY AWAITS' })}</span>
            <strong>{tx({ gu: 'એક રાજ્ય. અનેક યાદગાર સફરો.', en: 'One state. Countless stories.' })}</strong>
            <div className="plans-concierge-stats">
              <span><b>{destinations.length}</b><small>{tx({ gu: 'સ્થળો', en: 'destinations' })}</small></span>
              <span><b>{tripPlans.length}</b><small>{tx({ gu: 'વિગતવાર પ્લાન', en: 'full itineraries' })}</small></span>
              <span><b>{planCards.length}</b><small>{tx({ gu: 'રૂટ્સ', en: 'curated routes' })}</small></span>
            </div>
            <div className="plans-concierge-foot"><span aria-hidden="true">✦</span> {tx({ gu: 'ગુજરાતી અને અંગ્રેજી બંનેમાં', en: 'Available in English & Gujarati' })}</div>
          </aside>
        </div>
        <div className="plans-hero-bottom"><span>{tx({ gu: 'સંસ્કૃતિ · પ્રકૃતિ · વારસો · દરિયાકિનારો', en: 'CULTURE  ·  NATURE  ·  HERITAGE  ·  COAST' })}</span><span>{tx({ gu: 'તમારી સફર અહીંથી શરૂ થાય છે', en: 'YOUR JOURNEY BEGINS HERE' })}</span></div>
      </section>
      <div className="wrap pg-plans" style={{ padding: '38px 16px' }}>
        <div className="plans-section-heading" id="trip-routes">
          <div><span>{tx({ gu: 'તમારી સફર પસંદ કરો', en: 'FIND YOUR JOURNEY' })}</span><h2>{tx({ gu: 'ગુજરાતના ટ્રિપ પ્લાન', en: 'Explore curated trips' })}</h2></div>
          <p>{tx({ gu: 'તમારા સમય અને રસ પ્રમાણે યોગ્ય રૂટ શોધો.', en: 'Find a route that matches your time and interests.' })}</p>
        </div>
        <p className="note pc-note" style={{ marginTop: 0 }}>{tx({ gu: 'જતા પહેલાં ભાવ અને સમયની ખાતરી કરો.', en: 'Confirm prices and timings before you go.' })}</p>
        <label className="pc-search">
          <span>{tx({ gu: 'Trip Plan શોધો', en: 'Search trip plans' })}</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={tx({ gu: 'સ્થળ, વિસ્તાર અથવા રૂટનું નામ લખો…', en: 'Search a place, region or route…' })}
            aria-label={tx({ gu: 'ટ્રિપ પ્લાન શોધો', en: 'Search trip plans' })}
          />
        </label>
        <div className="pc-filters" role="group" aria-label={tx({ gu: 'વિસ્તાર પ્રમાણે ફિલ્ટર', en: 'Filter by region' })}>
          {[{ id: 'all', label: { gu: 'બધા', en: 'All' } }, ...PLAN_REGIONS].map((r) => (
            <button key={r.id} type="button" className={'pc-filter' + (region === r.id ? ' on' : '')} aria-pressed={region === r.id} onClick={() => setRegion(r.id)}>
              {tx(r.label)}
            </button>
          ))}
        </div>
        <p className="pc-count" aria-live="polite">
          {tx({ gu: `કુલ ${visible.length} પ્લાન`, en: `${visible.length} trip plans` })}
        </p>
        {visible.length ? (
          <ul className="grid plans-grid">
            {visible.map((c) => (
              <PlanCard key={c.id} c={c} />
            ))}
          </ul>
        ) : (
          <div className="pc-empty">
            <strong>{tx({ gu: 'કોઈ પ્લાન મળ્યો નથી', en: 'No trip plans found' })}</strong>
            <p>{tx({ gu: 'બીજું સ્થળ અથવા વિસ્તાર શોધો.', en: 'Try another place or region.' })}</p>
            <button type="button" className="btn out" onClick={() => { setSearch(''); setRegion('all'); }}>
              {tx({ gu: 'ફિલ્ટર સાફ કરો', en: 'Clear filters' })}
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function SuratBudgetCard() {
  const { tx } = useLang();
  const [v, setV] = useState({ adults: '2', children: '0', days: '2', transport: 'own', food: '', local: '', parking: '', shopping: '' });
  const [tk, setTk] = useState({ fort: true, sci: true, khoj: false, pop: false });
  const r = suratBudget({ ...v, local: v.transport === 'walk' ? 0 : v.local, tickets: tk });
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const tick = (k) => (e) => setTk({ ...tk, [k]: e.target.checked });
  const localLabel = {
    own: { gu: 'ઇંધણ (₹ પ્રતિ દિવસ)', en: 'Fuel (₹ per day)' },
    auto: { gu: 'ઓટો-રિક્ષા ભાડું (₹ પ્રતિ દિવસ)', en: 'Auto-rickshaw fares (₹ per day)' },
    bus: { gu: 'BRTS / સિટી બસ ભાડું (₹ પ્રતિ દિવસ)', en: 'BRTS / city bus fares (₹ per day)' },
    cab: { gu: 'એપ કેબ ભાડું (₹ પ્રતિ દિવસ)', en: 'App cab fares (₹ per day)' },
    walk: null,
  }[v.transport];
  const num = (k, label) => (
    <label>
      {tx(label)}
      <input type="number" min="0" step="any" inputMode="decimal" value={v[k]} onChange={set(k)} />
    </label>
  );
  const row = (label, value, strong) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '3px 0', fontWeight: strong ? 700 : 400 }}>
      <span>{tx(label)}</span>
      <span>{inr(value)}</span>
    </div>
  );
  const tickets = [
    ['fort', { gu: 'સુરત કિલ્લો: ₹100 પુખ્ત · ₹50 બાળકો (3–16)', en: 'Surat Fort: ₹100 adults · ₹50 children (3–16)' }],
    ['sci', { gu: 'સાયન્સ સેન્ટર + ડાયમંડ ગેલેરી: ₹60 પુખ્ત · ₹40 (5–18)', en: 'Science Centre + Diamond Gallery: ₹60 adults · ₹40 (ages 5–18)' }],
    ['khoj', { gu: 'ખોજ મ્યુઝિયમ: ₹60 પુખ્ત · ₹40 (5–18)', en: 'Khoj Museum: ₹60 adults · ₹40 (ages 5–18)' }],
    ['pop', { gu: 'પાવર ઑફ પ્લે: ₹40 (3–12 વર્ષ, ફક્ત બાળકો)', en: 'Power of Play: ₹40 (ages 3–12, children only)' }],
  ];
  return (
    <section id="sx-budget" style={{ scrollMarginTop: 80 }} className="card fact">
      <h2>{tx({ gu: 'આ પ્લાનનું બજેટ અંદાજ', en: 'Budget estimate for this plan' })}</h2>
      <div className="form">
        {num('adults', { gu: 'પુખ્ત', en: 'Adults' })}
        {num('children', { gu: 'બાળકો', en: 'Children' })}
        <label>
          {tx({ gu: 'દિવસની સંખ્યા', en: 'Number of days' })}
          <select value={v.days} onChange={set('days')}>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>
        </label>
        <label>
          {tx({ gu: 'મુસાફરીનું સાધન', en: 'Transport preference' })}
          <select value={v.transport} onChange={set('transport')}>
            <option value="own">{tx({ gu: 'કાર / બાઇક (પોતાનું વાહન)', en: 'Car / bike (own vehicle)' })}</option>
            <option value="auto">{tx({ gu: 'ઓટો-રિક્ષા', en: 'Auto-rickshaw' })}</option>
            <option value="bus">{tx({ gu: 'BRTS / સિટી બસ', en: 'BRTS / city bus' })}</option>
            <option value="cab">{tx({ gu: 'એપ કેબ', en: 'App cab' })}</option>
            <option value="walk">{tx({ gu: 'ચાલીને', en: 'Walking' })}</option>
          </select>
        </label>
      </div>
      <h3 style={{ marginBottom: 4 }}>{tx({ gu: 'પ્રવેશ ટિકિટ (SMC ના ચકાસેલા દર)', en: 'Entry tickets (verified SMC rates)' })}</h3>
      <div className="stack" style={{ gap: 6 }}>
        {tickets.map(([k, label]) => (
          <label key={k} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontWeight: 400 }}>
            <input type="checkbox" checked={tk[k]} onChange={tick(k)} style={{ width: 18, height: 18, flex: 'none', marginTop: 3 }} />
            <span>{tx(label)}</span>
          </label>
        ))}
      </div>
      <h3 style={{ margin: '14px 0 4px' }}>{tx({ gu: 'તમારા અંદાજ (તમે લખેલા આંકડા, સત્તાવાર ભાવ નથી)', en: 'Your estimates (numbers you type, not official prices)' })}</h3>
      <div className="form">
        {num('food', { gu: 'ખોરાક અને ભોજન (₹ પ્રતિ વ્યક્તિ પ્રતિ દિવસ)', en: 'Food & meals (₹ per person per day)' })}
        {localLabel ? num('local', localLabel) : null}
        {v.transport === 'own' ? num('parking', { gu: 'પાર્કિંગ (₹ પ્રતિ દિવસ)', en: 'Parking (₹ per day)' }) : null}
        {num('shopping', { gu: 'શોપિંગ અને અન્ય, વૈકલ્પિક (₹ કુલ)', en: 'Shopping & miscellaneous, optional (₹ total)' })}
      </div>
      <div aria-live="polite" style={{ marginTop: 14 }}>
        <b>{tx({ gu: 'પ્રવેશ ટિકિટ (SMC ના દર)', en: 'Entry tickets (SMC rates)' })}</b>
        {row({ gu: 'પ્રવેશ ટિકિટ કુલ', en: 'Entry tickets total' }, r.entry, true)}
        <b>{tx({ gu: 'તમારા અંદાજ', en: 'Your estimates' })}</b>
        {row({ gu: 'ખોરાક અને ભોજન', en: 'Food & meals' }, r.food)}
        {v.transport !== 'walk' ? row({ gu: 'સ્થાનિક મુસાફરી', en: 'Local transport' }, r.local) : null}
        {v.transport === 'own' ? row({ gu: 'પાર્કિંગ', en: 'Parking' }, r.parking) : null}
        {row({ gu: 'શોપિંગ અને અન્ય (વૈકલ્પિક)', en: 'Shopping & miscellaneous (optional)' }, r.shopping)}
        <hr style={{ border: 0, borderTop: '1px solid var(--line, #ccc)', margin: '8px 0' }} />
        {row({ gu: 'કુલ અંદાજિત ખર્ચ', en: 'Total estimated cost' }, r.total, true)}
        {row({ gu: 'પ્રતિ વ્યક્તિ', en: 'Per person' }, r.per)}
      </div>
      <p className="note">
        {tx({
          gu: 'ટિકિટની રકમ ઉપર બતાવેલા SMC દર મુજબ ગણાય છે. ખોરાક, મુસાફરી, પાર્કિંગ અને શોપિંગ ફક્ત તમારા પોતાના અંદાજ છે. દરેક સ્થળે ઉંમરની મર્યાદા અલગ છે. સુરત કિલ્લામાં 60 થી વધુ ઉંમરના માટે ટિકિટ ₹50 છે; અહીં ફક્ત પુખ્ત અને બાળકો ગણાય છે.',
          en: 'Ticket amounts use the SMC rates shown above. Food, transport, parking and shopping are only your own estimates. Age limits differ at each place. At Surat Fort the ticket for seniors above 60 is ₹50; this calculator counts only adults and children.',
        })}
      </p>
    </section>
  );
}

// Starting cities for the route links. Nothing is selected by default.
const START_CITIES = [
  { id: 'ahmedabad', name: { gu: 'અમદાવાદ', en: 'Ahmedabad' }, q: 'Ahmedabad, Gujarat' },
  { id: 'surat', name: { gu: 'સુરત', en: 'Surat' }, q: 'Surat, Gujarat' },
  { id: 'vadodara', name: { gu: 'વડોદરા', en: 'Vadodara' }, q: 'Vadodara, Gujarat' },
  { id: 'rajkot', name: { gu: 'રાજકોટ', en: 'Rajkot' }, q: 'Rajkot, Gujarat' },
  { id: 'bhuj', name: { gu: 'ભુજ', en: 'Bhuj' }, q: 'Bhuj, Gujarat' },
  { id: 'bhavnagar', name: { gu: 'ભાવનગર', en: 'Bhavnagar' }, q: 'Bhavnagar, Gujarat' },
];

export function PlanPage({ slug }) {
  const { t, tx } = useLang();
  const { toggle, info } = useTrip();
  const [added, setAdded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [startSel, setStartSel] = useState('');
  const [startCustom, setStartCustom] = useState('');
  const [date, setDate] = useState('');
  const [dateEdited, setDateEdited] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  // Today's date is set in the browser, so it is not frozen at build time.
  const [today, setToday] = useState('');
  useEffect(() => {
    const n = new Date();
    setToday(`${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`);
  }, []);
  const p = getTripPlan(slug);
  if (!p) return null;
  const enc = encodeURIComponent;
  const startCity = START_CITIES.find((c) => c.id === startSel);
  const from = startSel === 'other' ? startCustom.trim() : startCity ? startCity.q : '';
  const when = dateEdited ? date : (info && info.date) || '';
  const isMonday = p.explorer && when ? new Date(when + 'T00:00:00').getDay() === 1 : false;
  // Navigation link for one stop. Starting point is optional and can be anything the visitor types.
  const navUrl = (q) => 'https://www.google.com/maps/dir/?api=1&destination=' + enc(q) + (from ? '&origin=' + enc(from) : '');
  // Route link for one day. With no starting point typed, the day's own default route is used.
  const dayRoute = (day) => {
    if (!day.route) return day.mapsUrl || null;
    if (!from) return day.routeUrl;
    const dest = day.route[day.route.length - 1];
    const wps = day.route.slice(0, -1);
    return 'https://www.google.com/maps/dir/?api=1&origin=' + enc(from) + '&destination=' + enc(dest) + (wps.length ? '&waypoints=' + wps.map(enc).join('|') : '') + '&travelmode=driving';
  };
  const optionalWord = tx({ gu: 'વૈકલ્પિક', en: 'optional' });
  const planText = () => {
    const lines = [tp(tx(p.title)), tp(tx(p.summary)), ''];
    p.schedule.forEach((day) => {
      lines.push(tx(day.title) + (day.optional ? ` (${optionalWord})` : ''));
      const r = dayRoute(day);
      if (r) lines.push(r);
      day.stops.forEach((s, i) => {
        lines.push(`${i + 1}. ${tp(tx(s.text))}` + (s.minutes ? ` (${s.minutes} ${tx({ gu: 'મિનિટ', en: 'min' })})` : ''));
        (s.details || []).forEach((x) => lines.push('   ' + tx(x)));
      });
      lines.push('');
    });
    lines.push(typeof window !== 'undefined' ? window.location.href : '');
    return lines.join('\n');
  };
  // WhatsApp links have a length limit, so the big Surat plan is shared in short form.
  const shareText = () => {
    if (!p.explorer) return planText();
    const lines = [tp(tx(p.title)), ''];
    p.schedule.forEach((day) => {
      lines.push(tx(day.title) + (day.optional ? ` (${optionalWord})` : ''));
      const r = dayRoute(day);
      if (r) lines.push(r);
    });
    lines.push('', typeof window !== 'undefined' ? window.location.href : '');
    return lines.join('\n');
  };
  const copyPlan = async () => {
    try {
      await navigator.clipboard.writeText(planText());
      setCopied(true);
      setCopyFailed(false);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  };
  const addAll = () => {
    p.destinations.forEach((s) => getDestination(s) && toggle(s, true));
    setAdded(true);
  };
  const small = { fontSize: 13, marginTop: 2 };
  const placeWord = (c) => (c === 1 ? 'place' : 'places');
  const defaultChips = [
    p.region || { gu: `${p.days} દિવસ`, en: `${p.days} ${p.days === 1 ? 'day' : 'days'}` },
    { gu: `${p.placesCount || p.destinations.length} સ્થળો`, en: `${p.placesCount || p.destinations.length} ${placeWord(p.placesCount || p.destinations.length)}` },
  ];
  return (
    <>
      <Banner title={tx(p.title)} subtitle={tx(p.summary)} />
      <div className="wrap pg-plan" style={{ padding: '26px 16px' }}>
        <Link className="back" href={paths.plans}>
          ← {t('tpPageTitle')}
        </Link>
        <ul className="chips overview">
          {(p.chips || defaultChips).map((c) => (
            <li key={c.en}><span>{tx(c)}</span></li>
          ))}
        </ul>
        {p.explorer ? (
          <ul className="chips" aria-label={tx({ gu: 'ઝડપી નેવિગેશન', en: 'Quick navigation' })} style={{ marginBottom: 14 }}>
            {[
              ['sx-day1', { gu: 'દિવસ 1 – હેરિટેજ અને ઇતિહાસ', en: 'Day 1 – Heritage & History' }],
              ['sx-day2', { gu: 'દિવસ 2 – આધુનિક અને સાયન્સ', en: 'Day 2 – Modern & Science' }],
              ['sx-day3', { gu: 'દિવસ 3 – પ્રકૃતિ અને પાર્ક (વૈકલ્પિક)', en: 'Day 3 – Nature & Parks (optional)' }],
              ['sx-food', { gu: 'ખોરાક અને શોપિંગ (વૈકલ્પિક)', en: 'Food & Shopping (optional)' }],
              ['sx-budget', { gu: 'બજેટ અંદાજ', en: 'Budget Estimator' }],
            ].map(([id, label]) => (
              <li key={id}>
                <a
                  href={'#' + id}
                  onClick={(e) => {
                    const el = document.getElementById(id);
                    if (el) {
                      e.preventDefault();
                      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  {tx(label)}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="two">
          <div className="stack">
            <section className="card fact">
              <h2>{t('scheduleLbl')}</h2>
              <div className="form" style={{ marginBottom: 10 }}>
                <label>
                  {tx({ gu: 'તમે ક્યાંથી શરૂ કરશો? (વૈકલ્પિક)', en: 'Where will you start from? (optional)' })}
                  <select value={startSel} onChange={(e) => setStartSel(e.target.value)}>
                    <option value="">{tx({ gu: '— પસંદ કરો —', en: '— Choose —' })}</option>
                    {START_CITIES.map((c) => (
                      <option key={c.id} value={c.id}>{tx(c.name)}</option>
                    ))}
                    <option value="other">{tx({ gu: 'બીજું સ્થળ (જાતે લખો)', en: 'Other (type your own)' })}</option>
                  </select>
                </label>
                {startSel === 'other' ? (
                  <label>
                    {tx({ gu: 'શરૂઆતનું સ્થળ', en: 'Starting point' })}
                    <input type="text" value={startCustom} onChange={(e) => setStartCustom(e.target.value)} placeholder={tx({ gu: 'દા.ત. તમારું શહેર, હોટેલ કે વિસ્તાર', en: 'e.g. your city, hotel or area' })} />
                  </label>
                ) : null}
              </div>
              {p.explorer ? (
                <>
                  <div className="form" style={{ marginBottom: 10 }}>
                    <label>
                      {tx({ gu: 'પ્રવાસની તારીખ (વૈકલ્પિક)', en: 'Travel date (optional)' })}
                      <input type="date" min={today || undefined} value={when} onChange={(e) => { setDate(e.target.value); setDateEdited(true); }} />
                    </label>
                  </div>
                  {isMonday ? (
                    <p className="note" role="alert" style={{ fontWeight: 600 }}>
                      {tx({
                        gu: 'તમે સોમવાર પસંદ કર્યો છે. સુરત કિલ્લો અને સાયન્સ સેન્ટર સોમવારે બંધ રહે છે. કૃપા કરીને બીજો દિવસ પસંદ કરો, અથવા દિવસોનો ક્રમ બદલો (દિવસ 1 અને સાયન્સ સેન્ટરનો સ્ટોપ અસર પામે છે).',
                        en: 'You picked a Monday. Surat Fort and the Science Centre are closed on Mondays. Please choose another date, or change the order of the days (Day 1 and the Science Centre stop are affected).',
                      })}
                    </p>
                  ) : null}
                  <p className="note">
                    {tx({
                      gu: 'આ બંને નિર્ધારિત રજાઓમાં પણ બંધ રહે છે (જેમ કે દિવાળી, ધુળેટી, ઉત્તરાયણ, આનંદ ચૌદસ). જતાં પહેલાં તારીખો ચકાસો.',
                      en: 'Both are also closed on some designated holidays (for example Diwali, Dhuleti, Uttarayan, Anand Chaudas). Please check the dates before you go.',
                    })}
                  </p>
                </>
              ) : null}
              {p.schedule.map((day, di) => {
                const route = dayRoute(day);
                return (
                  <div key={day.title.en} id={p.explorer ? 'sx-' + ['day1', 'day2', 'day3', 'food'][di] : undefined} style={{ marginTop: 10, scrollMarginTop: 80 }}>
                    <span className="day">{tx(day.title)}</span>
                    {day.optional ? (
                      <span className="badge b-estimate" style={{ marginLeft: 8 }}>{tx({ gu: 'વૈકલ્પિક', en: 'Optional' })}</span>
                    ) : null}
                    {route ? (
                      <a className="btn out" style={{ marginLeft: 10 }} target="_blank" rel="noopener noreferrer" href={route}>
                        {day.route
                          ? tx({ gu: 'આ દિવસનો રૂટ Google Maps માં ખોલો', en: 'Open this day’s route in Google Maps' })
                          : tx({ gu: 'Google Maps માં ખોલો', en: 'Open in Google Maps' })}
                      </a>
                    ) : null}
                    {day.visitTime ? <p className="muted" style={small}>{tx(day.visitTime)}</p> : null}
                    <ol className="steps">
                      {day.stops.map((s, i) => {
                        const d = s.destination ? getDestination(s.destination) : null;
                        return (
                          <li key={i}>
                            {tp(tx(s.text))}
                            {s.optionalStop ? (
                              <>
                                {' '}
                                <span className="badge b-estimate">{tx({ gu: 'વૈકલ્પિક', en: 'Optional' })}</span>
                              </>
                            ) : null}
                            {s.minutes ? ` · ${tx({ gu: `${s.minutes} મિનિટની મુલાકાત`, en: `${s.minutes} min visit` })}` : null}
                            {d ? (
                              <>
                                {' '}
                                <Link href={destPath(d.slug)}>
                                  <b>→ {tp(tx(d.name))}</b>
                                </Link>
                              </>
                            ) : null}
                            {(s.details || []).map((x, k) => (
                              <div key={k} className="muted" style={small}>{tx(x)}</div>
                            ))}
                            {s.confirm ? <div className="muted" style={small}>{tx({ gu: 'મુલાકાત પહેલાં ખાતરી કરો', en: 'Please confirm before visiting' })}</div> : null}
                            {s.query ? (
                              <div style={small}>
                                <a target="_blank" rel="noopener noreferrer" href={navUrl(s.query)}>
                                  {tx({ gu: 'Google Maps પર લાઇવ દિશા જુઓ', en: 'Check live directions on Google Maps' })}
                                </a>
                              </div>
                            ) : null}
                            {s.search ? (
                              <div style={small}>
                                <a target="_blank" rel="noopener noreferrer" href={mapsSearch(s.search)}>
                                  {tx({ gu: 'Google Maps પર શોધો', en: 'Search on Google Maps' })}
                                </a>
                              </div>
                            ) : null}
                            {s.foodStop ? (
                              <div style={small}>
                                <Link href={paths.food}>
                                  <b>{t('toolFood')} →</b>
                                </Link>
                              </div>
                            ) : null}
                          </li>
                        );
                      })}
                    </ol>
                    {(day.notes || []).map((n, k) => (
                      <p key={k} className="note">{tx(n)}</p>
                    ))}
                  </div>
                );
              })}
              <p className="note">{p.note ? tp(tx(p.note)) : t('planNote')}</p>
            </section>
            <section className="card fact">
              <h2>{t('placesCovered')}</h2>
              <ul className="chips">
                {p.destinations.map((s) => {
                  const d = getDestination(s);
                  return d ? (
                    <li key={s}>
                      <Link href={destPath(s)}>{tp(tx(d.name))}</Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </section>
            {p.budget ? (
              <section className="card fact">
                <h2>{tx({ gu: 'ખર્ચ', en: 'Budget' })}</h2>
                <ul className="chk">
                  {p.budget.items.map((x) => (
                    <li key={x.en}>{tp(tx(x))}</li>
                  ))}
                </ul>
                <p className="note">{tx({ gu: 'બાકીના ખર્ચ ચકાસેલા નથી: બાકી. બજેટ કેલ્ક્યુલેટરમાં તમારા પોતાના આંકડા નાખો.', en: 'All other costs are not verified: pending. Enter your own numbers in the Budget Calculator.' })}</p>
              </section>
            ) : null}
            {p.explorer ? <SuratBudgetCard key={resetKey} /> : null}
          </div>
          <aside className="stack">
            {p.cityTour ? (
              <section className="card fact">
                <h2>{tx({ gu: 'શહેરમાં ફરવા માટે', en: 'Getting around the city' })}</h2>
                <p>{tx({ gu: 'અગાઉના સ્થળથી અંતર અને મુસાફરીનો સમય અહીં લખ્યા નથી. દરેક દિવસનો રૂટ અથવા દરેક સ્થળની “લાઇવ દિશા” લિંક Google Maps માં ખોલો. ઉપર શરૂઆતનું સ્થળ તમારી રીતે લખી શકો છો.', en: 'Distance and travel time from the previous stop are not listed here. Open each day’s route, or the “live directions” link on each stop, in Google Maps. You can type your own starting point above.' })}</p>
              </section>
            ) : (
            <section className="card fact">
              <h2>{t('startingPoint')}</h2>
              <p>{from ? from : tx({ gu: 'ઉપર શરૂઆતનું સ્થળ પસંદ કરો. ન પસંદ કરો તો Google Maps તમારું વર્તમાન સ્થળ વાપરશે.', en: 'Choose a starting point above. If you do not, Google Maps uses your current location.' })}</p>
              <div className="row">
                <h2>{t('distanceTime')}</h2>
                {p.roadKm && p.roadKmStatus === 'official' && p.travelTimeStatus !== 'official' ? (
                  <span className="badge b-official">
                    {tx({ en: `${p.roadKm} km (Gujarat Tourism) | Travel time: see Google Maps`, gu: `${p.roadKm} કિમી (ગુજરાત ટુરિઝમ) | મુસાફરીનો સમય: Google Maps જુઓ` })}
                  </span>
                ) : (
                  <Badge status={p.distanceTime ? 'draft' : 'pending'} />
                )}
              </div>
              <p>{p.distanceTime ? tp(tx(p.distanceTime)) : tx({ gu: 'અંતર અને મુસાફરીનો સમય અહીં ચકાસેલા નથી. તે જોવા માટે નીચે Google Maps રૂટ ખોલો.', en: 'Distance and travel time are not verified here. Open the route in Google Maps below to see them.' })}</p>
              <p className="note">{tx({ gu: 'જ્યાં લખ્યું છે ત્યાં અંતર ગુજરાત ટુરિઝમ મુજબ છે. મુસાફરીના સમય અને બીજા અંતર માટે નીચેનું Google Maps બટન વાપરો.', en: 'Distance is from Gujarat Tourism where stated. For travel time and other distances, use the Google Maps button below.' })}</p>
              <a className="btn" target="_blank" rel="noopener noreferrer" href={planRoute(p, from)}>
                {t('routeBtn')}
              </a>
            </section>
            )}
            {p.explorer ? (
              <section className="card fact">
                <h2>{tx({ gu: 'જગદીશચંદ્ર બોઝ એક્વેરિયમ: હાલ બંધ', en: 'Jagdishchandra Bose Aquarium: temporarily closed' })}</h2>
                <p>{tx({ gu: 'SMC ની સૂચના મુજબ એક્વેરિયમ હાલ બંધ છે, તેથી તે આ પ્લાનમાં સક્રિય સ્ટોપ તરીકે નથી. ફરી ખુલવાની તારીખ ચકાસાયેલી નથી. જતાં પહેલાં SMC પાસે ખાતરી કરો.', en: 'According to the SMC notice the aquarium is temporarily closed, so it is not an active stop in this plan. A reopening date has not been confirmed. Please check with SMC before you go.' })}</p>
              </section>
            ) : null}
            <section className="card fact">
              <h2>{t('foodStops')}</h2>
              <p>{t('foodStopsDesc')}</p>
              <Link href={paths.food}>
                <b>{t('toolFood')} →</b>
              </Link>
              <h2 style={{ marginTop: 10 }}>{t('stayLbl')}</h2>
              <p>{tx({ gu: 'અહીં હોટેલની યાદી ચકાસેલી નથી. દરેક સ્થળ નજીક રહેવાની જગ્યા Google Maps પર જુઓ.', en: 'Hotel listings are not verified here. See stays near each place on Google Maps.' })}</p>
              <ul className="chips">
                {p.destinations.map((s) => {
                  const d = getDestination(s);
                  return d ? (
                    <li key={s}>
                      <a target="_blank" rel="noopener noreferrer" href={mapsSearch('hotels near ' + d.mapsQuery)}>
                        {tx({ gu: tp(tx(d.name)) + ' નજીક હોટેલ', en: 'Hotels near ' + tp(tx(d.name)) })}
                      </a>
                    </li>
                  ) : null;
                })}
              </ul>
            </section>
            <section className="card">
              <button type="button" className={'btn' + (added ? ' on' : '')} onClick={addAll}>
                {added ? tx({ gu: '✓ બધાં સ્થળો ઉમેર્યાં', en: '✓ All places added' }) : tx({ gu: '➕ બધાં સ્થળો કસ્ટમ ટ્રિપમાં ઉમેરો', en: '➕ Add all places to Custom Trip Builder' })}
              </button>
              {added ? (
                <Link href={'/trip-planner/build'}>
                  <b>{tx({ gu: 'કસ્ટમ ટ્રિપ બિલ્ડર ખોલો', en: 'Open Custom Trip Builder' })} →</b>
                </Link>
              ) : null}
              <button type="button" className="btn out" onClick={copyPlan}>
                {copied ? tx({ gu: '✓ કૉપિ થયું', en: '✓ Copied' }) : tx({ gu: 'પ્લાન કૉપિ કરો', en: 'Copy this plan' })}
              </button>
              {copyFailed ? <p className="note" role="status">{t('copyFailed')}</p> : null}
              <a
                className="btn out"
                target="_blank"
                rel="noopener noreferrer"
                href={'https://wa.me/?text=' + encodeURIComponent(shareText())}
              >
                {tx({ gu: 'WhatsApp પર શેર કરો', en: 'Share on WhatsApp' })}
              </a>
              {p.explorer ? (
                <button
                  type="button"
                  className="btn out"
                  onClick={() => {
                    setStartSel('');
                    setStartCustom('');
                    setDate('');
                    setDateEdited(true);
                    setAdded(false);
                    setCopied(false);
                    setCopyFailed(false);
                    setResetKey((k) => k + 1);
                  }}
                >
                  {tx({ gu: 'રીસેટ: શરૂઆતનું સ્થળ, તારીખ અને બજેટ', en: 'Reset starting point, date and budget' })}
                </button>
              ) : null}
              <Link href={paths.budget}>
                <b>{t('budgetLink')} →</b>
              </Link>
              <Link href={paths.safety}>
                <b>{t('seeSafety')} →</b>
              </Link>
            </section>
          </aside>
        </div>
      </div>
    </>
  );
}
