'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowDownRight, ArrowRight, ArrowUpRight, CalendarDays, Check, Compass, MapPin, MapPinned, Search, Sparkles, X } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { planCards, PLAN_REGIONS } from '../data/trip-planner-plan-cards';
import { tripPlans } from '../data/trip-planner-trips';
import { destinations } from '../data/destinations';
import { IMG, CARD_IMG, thumb } from '../lib/images';

const COPY = {
  eyebrow: { en: 'THE ART OF TRAVELLING GUJARAT', gu: 'ગુજરાતની સફર, તમારી રીતે' },
  titleA: { en: 'Find your kind', gu: 'તમારી પસંદની' },
  titleB: { en: 'of Gujarat.', gu: 'ગુજરાત સફર શોધો.' },
  intro: { en: 'Thoughtfully curated journeys, beautiful places and the freedom to make every mile your own.', gu: 'પસંદગીના તૈયાર પ્રવાસ, સુંદર સ્થળો અને તમારી રીતે દરેક સફર ગોઠવવાની સરળતા.' },
  explore: { en: 'Explore journeys', gu: 'પ્રવાસ જુઓ' },
  build: { en: 'Build my trip', gu: 'મારી ટ્રિપ બનાવો' },
  ready: { en: 'READY WHEN YOU ARE', gu: 'તમારા માટે તૈયાર પ્રવાસ' },
  readyTitle: { en: 'Trips worth taking', gu: 'યાદગાર તૈયાર પ્રવાસ' },
  readySub: { en: 'Handpicked day-by-day journeys. Choose one, then make it yours.', gu: 'પહેલેથી ગોઠવેલા દિવસવાર પ્રવાસ. પસંદ કરો અને તમારી રીતે બદલો.' },
  allTrips: { en: 'All ready-made trips', gu: 'બધા તૈયાર પ્રવાસ' },
  routes: { en: 'ROUTES TO EXPLORE', gu: 'શોધવા જેવા રૂટ્સ' },
  routesTitle: { en: 'One state.', gu: 'એક ગુજરાત,' },
  readyPlan: { en: 'READY PLAN', gu: 'તૈયાર પ્લાન' },
  viewAllRoutes: { en: 'View all', gu: 'બધા' },
  viewNineRoutes: { en: 'Show 9 routes', gu: '9 રૂટ બતાવો' },
  stopsLabel: { en: 'Places on this route', gu: 'આ રૂટનાં સ્થળો' },
  routeTrail: { en: 'Trail', gu: 'સફર' },
  readyTripsLabel: { en: 'READY TRIPS', gu: 'તૈયાર પ્રવાસ' },
  routesLabel: { en: 'ROUTES', gu: 'રૂટ્સ' },
  routesSub: { en: 'Browse regional circuits and discover how Gujarat connects.', gu: 'વિસ્તાર પ્રમાણે રૂટ્સ જુઓ અને ગુજરાતને નવી રીતે જાણો.' },
  all: { en: 'All regions', gu: 'બધા વિસ્તાર' },
  search: { en: 'Search a place or route', gu: 'સ્થળ અથવા રૂટ શોધો' },
  custom: { en: 'MAKE IT YOURS', gu: 'તમારી પસંદગીની ટ્રિપ' },
  customTitle: { en: 'Your places. Your pace.', gu: 'તમારા સ્થળો. તમારી ગતિ.' },
  customSub: { en: 'Pick the places you want to visit. We’ll arrange them into a simple trip outline you can open on the map.', gu: 'જ્યાં જવું હોય તે સ્થળો પસંદ કરો. અમે તેને સરળ પ્રવાસ ક્રમમાં ગોઠવીશું અને નકશામાં બતાવીશું.' },
  choose: { en: 'Choose your places', gu: 'તમારા સ્થળો પસંદ કરો' },
  days: { en: 'Trip length', gu: 'પ્રવાસના દિવસો' },
  selected: { en: 'places selected', gu: 'સ્થળો પસંદ' },
  selectionHint: { en: 'Choose at least 2 places. You can select up to 10 for one Google Maps route.', gu: 'રૂટ બનાવવા ઓછામાં ઓછાં 2 સ્થળો પસંદ કરો. એક Google Maps રૂટમાં વધુમાં વધુ 10 સ્થળો પસંદ કરી શકો છો.' },
  maxReached: { en: '10 places selected — remove one to add another.', gu: '10 સ્થળો પસંદ થયાં — બીજું ઉમેરવા એક સ્થળ દૂર કરો.' },
  addOneMore: { en: 'Choose one more place to create a route.', gu: 'રૂટ બનાવવા એક વધુ સ્થળ પસંદ કરો.' },
  clear: { en: 'Clear', gu: 'સાફ કરો' },
  openMap: { en: 'Open route in Google Maps', gu: 'Google Maps માં રૂટ ખોલો' },
  fullPlanner: { en: 'Open in Trip Planner', gu: 'ટ્રિપ પ્લાનરમાં ખોલો' },
  day: { en: 'Day', gu: 'દિવસ' },
  noResults: { en: 'No matching routes. Try another search or region.', gu: 'આ શોધમાં રૂટ મળ્યો નથી. બીજી શોધ અથવા વિસ્તાર અજમાવો.' },
  viewPlan: { en: 'View itinerary', gu: 'પ્રવાસની વિગત' },
  viewRoute: { en: 'View route', gu: 'રૂટ જુઓ' },
  viewMoreRoutes: { en: 'View more routes', gu: 'વધુ રૂટ જુઓ' },
  viewFewerRoutes: { en: 'View fewer routes', gu: 'ઓછા રૂટ જુઓ' },
  places: { en: 'places', gu: 'સ્થળો' },
  daysWord: { en: 'days', gu: 'દિવસ' },
  detail: { en: 'DAY-BY-DAY ITINERARY', gu: 'દિવસવાર પ્રવાસ' },
  routeOnly: { en: 'CURATED ROUTE', gu: 'પસંદ કરેલો રૂટ' },
  start: { en: 'Start with a plan', gu: 'તૈયાર પ્રવાસથી શરૂ કરો' },
  footerLine: { en: 'Less planning stress. More Gujarat.', gu: 'ઓછી ગોઠવણની ચિંતા. ગુજરાતની વધુ સફર.' },
};

const text = (obj, lang) => obj?.[lang] ?? obj?.en ?? '';
const routeUrl = (queries) => {
  const clean = queries.filter(Boolean);
  if (!clean.length) return 'https://www.google.com/maps';
  const params = new URLSearchParams({ api: '1', origin: clean[0], destination: clean[clean.length - 1], travelmode: 'driving' });
  if (clean.length > 2) params.set('waypoints', clean.slice(1, -1).join('|'));
  return 'https://www.google.com/maps/dir/?' + params.toString();
};
const destinationBySlug = new Map(destinations.map((d) => [d.slug, d]));
const plannerPath = (slug) => '/trip-planner/' + slug;
const placeWord = (count, lang) => lang === 'gu' ? (count === 1 ? 'સ્થળ' : 'સ્થળો') : count === 1 ? 'place' : 'places';

export function TripPlannerPage() {
  const { lang, lp } = useLang();
  const tx = (obj) => text(obj, lang);
  const routeCount = planCards.length;
  const [region, setRegion] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState([]);
  const [days, setDays] = useState(2);
  const [placeQuery, setPlaceQuery] = useState('');
  const [showAllTrips, setShowAllTrips] = useState(false);
  const [showAllRoutes, setShowAllRoutes] = useState(false);

  const readyTrips = useMemo(() => tripPlans.filter((p) => {
    const q = query.trim().toLowerCase();
    return !q || [p.title.en, p.title.gu, p.summary.en, p.summary.gu, ...p.destinations.flatMap((slug) => [slug, destinationBySlug.get(slug)?.name?.en, destinationBySlug.get(slug)?.name?.gu])].join(' ').toLowerCase().includes(q);
  }), [query]);
  const visibleTrips = showAllTrips ? readyTrips : readyTrips.slice(0, 6);
  const tripImages = useMemo(() => {
    const used = new Set();
    return readyTrips.map((plan) => {
      for (const slug of plan.destinations) {
        const raw = IMG[CARD_IMG[slug] || slug] || destinationBySlug.get(slug)?.image;
        const key = raw ? thumb(raw) : null;
        if (key && !used.has(key)) { used.add(key); return raw; }
      }
      return null;
    });
  }, [readyTrips]);
  const visibleRoutes = useMemo(() => planCards.filter((c) => {
    const regionMatch = region === 'all' || c.region === region;
    const q = query.trim().toLowerCase();
    const routeText = [...(c.route?.en || []), ...(c.route?.gu || []), c.id, ...c.stops.flatMap((slug) => [slug, destinationBySlug.get(slug)?.name?.en, destinationBySlug.get(slug)?.name?.gu])].join(' ').toLowerCase();
    return regionMatch && (!q || routeText.includes(q));
  }), [region, query]);
  const visibleRouteCards = showAllRoutes ? visibleRoutes : visibleRoutes.slice(0, 9);
  const routeImages = useMemo(() => {
    const used = new Set();
    return visibleRoutes.map((route) => {
      for (const slug of route.stops) {
        const raw = IMG[CARD_IMG[slug] || slug] || destinationBySlug.get(slug)?.image;
        const imageKey = raw ? thumb(raw) : null;
        if (imageKey && !used.has(imageKey)) { used.add(imageKey); return raw; }
      }
      return null;
    });
  }, [visibleRoutes]);
  const placeList = useMemo(() => destinations.filter((d) => {
    const q = placeQuery.trim().toLowerCase();
    return !q || [d.name.en, d.name.gu, d.district.en, d.district.gu].join(' ').toLowerCase().includes(q);
  }), [placeQuery]);
  const chosenPlaces = selected.map((slug) => destinationBySlug.get(slug)).filter(Boolean);
  const dayGroups = Array.from({ length: Math.min(days, Math.max(1, chosenPlaces.length)) }, (_, i) => []);
  chosenPlaces.forEach((place, i) => dayGroups[Math.min(dayGroups.length - 1, Math.floor(i * dayGroups.length / chosenPlaces.length))].push(place));
  const chosenMap = routeUrl(chosenPlaces.map((d) => d.mapsQuery));
  const togglePlace = (slug) => setSelected((current) => {
    if (current.includes(slug)) return current.filter((x) => x !== slug);
    if (current.length >= 10) return current;
    return [...current, slug];
  });

  return (
    <main className="tp-experience">
      <section className="tp-hero">
        <div className="tp-hero-image" />
        <div className="tp-hero-shade" />
        <div className="tp-shell tp-hero-content">
          <div className="tp-eyebrow"><span />{tx(COPY.eyebrow)}</div>
          <h1>{tx(COPY.titleA)}<br /><em>{tx(COPY.titleB)}</em></h1>
          <p>{tx(COPY.intro)}</p>
          <div className="tp-hero-actions">
            <a className="tp-button tp-button-light" href="#tp-ready">{tx(COPY.explore)} <ArrowUpRight size={17} /></a>
            <a className="tp-button tp-button-glass" href="#tp-build">{tx(COPY.build)} <ArrowDownRight size={17} /></a>
          </div>
          <div className="tp-hero-foot"><span>GUJARAT, INDIA</span><span>22.2587° N&nbsp;&nbsp; 71.1924° E</span></div>
        </div>
        <div className="tp-hero-stamp"><Compass size={19}/><span>CURATED<br/>FOR DISCOVERY</span></div>
      </section>

      <div className="tp-shell">
        <section className="tp-search-panel" aria-label={tx(COPY.search)}>
          <div className="tp-search-icon"><Search size={19}/></div>
          <div className="tp-search-field"><label htmlFor="tp-route-search">{tx(COPY.search)}</label><input id="tp-route-search" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); document.getElementById('tp-ready')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }} placeholder={lang === 'gu' ? 'જેમ કે કચ્છ, સાપુતારા, દરિયાકિનારો...' : 'Try Kutch, Saputara, coastal escapes...'} /></div>
          <div className="tp-search-divider" />
          <div className="tp-search-meta"><span>{tx(COPY.readyTripsLabel)}</span><b>{tripPlans.length}</b></div>
          <div className="tp-search-meta"><span>{tx(COPY.routesLabel)}</span><b>{planCards.length}</b></div>
          <a href="#tp-ready" className="tp-search-go" aria-label={tx(COPY.explore)}><ArrowRight size={20}/></a>
        </section>

        <section className="tp-section tp-ready" id="tp-ready">
          <div className="tp-section-heading">
            <div><div className="tp-kicker">{tx(COPY.ready)}</div><h2>{tx(COPY.readyTitle)}</h2><p>{tx(COPY.readySub)}</p></div>
            <button className="tp-text-button" onClick={() => setShowAllTrips((v) => !v)}>{showAllTrips ? (lang === 'gu' ? 'ઓછા બતાવો' : 'Show less') : tx(COPY.allTrips)} <ArrowUpRight size={16}/></button>
          </div>
          <div className="tp-trip-grid">
            {visibleTrips.map((p, index) => {
              const first = p.destinations[0];
              const tripIndex = readyTrips.findIndex((plan) => plan.slug === p.slug);
              const image = tripImages[tripIndex];
              const title = tx(p.title);
              return (
                <article className={'tp-trip-card ' + (index === 0 ? 'tp-trip-featured' : '')} key={p.slug}>
                  <Link href={lp(plannerPath(p.slug))} className="tp-card-image-link">
                    <div className={'tp-card-image' + (!image ? ' tp-card-image-empty' : '')} style={image ? { backgroundImage: 'url("' + thumb(image) + '")' } : undefined}>
                      {!image ? <strong>{tx(destinationBySlug.get(first)?.name || p.title)}</strong> : null}
                      <span className="tp-card-index">{String(index + 1).padStart(2, '0')}</span>
                      <span className="tp-card-tag">{tx(COPY.detail)}</span>
                    </div>
                  </Link>
                  <div className="tp-trip-card-body">
                    <span className="tp-ready-plan-label">{tx(COPY.readyPlan)}</span>
                    <div className="tp-card-meta"><span><CalendarDays size={14}/>{p.days} {tx(COPY.daysWord)}</span><span><MapPin size={14}/>{p.destinations.length} {placeWord(p.destinations.length, lang)}</span></div>
                    <h3><Link href={lp(plannerPath(p.slug))}>{title}</Link></h3>
                    <p>{tx(p.summary)}</p>
                    <div className="tp-card-footer"><span>{tx(p.region)}</span><Link href={lp(plannerPath(p.slug))}>{tx(COPY.viewPlan)} <ArrowUpRight size={15}/></Link></div>
                  </div>
                </article>
              );
            })}
          </div>
          {visibleTrips.length === 0 ? <p className="tp-empty">{tx(COPY.noResults)}</p> : null}
        </section>

        <section className="tp-build-section" id="tp-build">
          <div className="tp-build-intro">
            <div className="tp-kicker">{tx(COPY.custom)}</div>
            <h2>{tx(COPY.customTitle)}</h2>
            <p>{tx(COPY.customSub)}</p>
            <div className="tp-build-note"><Sparkles size={17}/><span>{lang === 'gu' ? 'પસંદગી બદલશો તો પ્રવાસનો ક્રમ તરત અપડેટ થશે.' : 'Your outline updates as you choose places.'}</span></div>
          </div>
          <div className="tp-builder">
            <div className="tp-builder-top"><div><span>01 / SELECT</span><h3>{tx(COPY.choose)}</h3></div><b>{selected.length.toString().padStart(2, '0')} <small>{lang === 'gu' ? tx(COPY.selected) : `${placeWord(selected.length, lang)} selected`}</small></b></div>
            <div className="tp-place-search"><Search size={17}/><input value={placeQuery} onChange={(e) => setPlaceQuery(e.target.value)} placeholder={lang === 'gu' ? 'ગુજરાતનાં 61 સ્થળોમાં શોધો...' : 'Search across 61 Gujarat destinations...'} /></div>
            <div className="tp-place-list">
              {placeList.map((d) => {
                const active = selected.includes(d.slug);
                const image = IMG[CARD_IMG[d.slug] || d.slug] || d.image;
                return <button type="button" key={d.slug} className={'tp-place-option ' + (active ? 'selected' : '')} onClick={() => togglePlace(d.slug)}>
                  <span className="tp-place-thumb" style={image ? { backgroundImage: 'url("' + thumb(image) + '")' } : undefined}/>
                  <span className="tp-place-name"><b>{d.name[lang]}</b><small>{d.district[lang]}</small></span>
                  <span className="tp-place-check">{active ? <Check size={15}/> : <span>+</span>}</span>
                </button>;
              })}
            </div>
            <div className="tp-builder-controls">
              <label>{tx(COPY.days)}<select value={days} onChange={(e) => setDays(Number(e.target.value))}>{[1,2,3,4,5,6,7].map((n) => <option key={n} value={n}>{n} {tx(COPY.daysWord)}</option>)}</select></label>
              <button type="button" className="tp-clear" onClick={() => setSelected([])}><X size={15}/>{tx(COPY.clear)}</button>
            </div>
            {selected.length > 0 ? <div className="tp-generated">
              <div className="tp-generated-heading"><span>YOUR JOURNEY</span><b>{selected.length} {placeWord(selected.length, lang)} · {Math.min(days, selected.length)} {tx(COPY.daysWord)}</b></div>
              <p className="tp-selection-hint">{selected.length >= 10 ? tx(COPY.maxReached) : selected.length === 1 ? tx(COPY.addOneMore) : tx(COPY.selectionHint)}</p>
              {dayGroups.map((group, i) => group.length ? <div className="tp-generated-day" key={i}><span className="tp-day-label">{tx(COPY.day)} {i + 1}</span><div>{group.map((d) => <span className="tp-generated-stop" key={d.slug}><MapPin size={13}/>{d.name[lang]}</span>)}</div></div> : null)}
              {selected.length > 0 ? <div className="tp-builder-cta">{selected.length >= 2 ? <a className="tp-button tp-button-navy" href={chosenMap} target="_blank" rel="noreferrer">{tx(COPY.openMap)} <ArrowUpRight size={16}/></a> : null}<Link className="tp-button tp-button-outline" href={lp('/trip-planner/build?places='+encodeURIComponent(selected.join(','))+'&days='+days)}>{tx(COPY.fullPlanner)} <ArrowUpRight size={16}/></Link></div> : null}
            </div> : <div className="tp-builder-empty"><MapPinned size={25}/><b>{lang === 'gu' ? 'તમારી સફર અહીંથી શરૂ થાય છે' : 'Your journey starts here'}</b><span>{lang === 'gu' ? 'ઉપરથી ઓછામાં ઓછાં 2 સ્થળો પસંદ કરો.' : 'Choose places above to see your trip take shape.'}</span></div>}
          </div>
        </section>
        <section className="tp-route-section">
          <div className="tp-section-heading tp-route-heading">
            <div><div className="tp-kicker">{tx(COPY.routes)}</div><h2>{lang === 'gu' ? `${tx(COPY.routesTitle)} ફરવાની ${routeCount} રીતો.` : `${tx(COPY.routesTitle)} ${routeCount} ways to explore.`}</h2><p>{tx(COPY.routesSub)}</p></div>
            <div className="tp-route-count"><b>{planCards.length}</b><span>CURATED<br/>ROUTES</span></div>
          </div>
          <div className="tp-filter-row">
            <div className="tp-region-filters">
              <button className={region === 'all' ? 'active' : ''} onClick={() => setRegion('all')}>{tx(COPY.all)}</button>
              {PLAN_REGIONS.map((r) => <button key={r.id} className={region === r.id ? 'active' : ''} onClick={() => setRegion(r.id)}>{tx(r.label)}</button>)}
            </div>
            <span className="tp-result-count">{visibleRoutes.length} {lang === 'gu' ? 'રૂટ્સ' : 'routes'}</span>
          </div>
          <div className={"tp-route-grid "+(showAllRoutes?"tp-routes-expanded":"")}>
            {visibleRouteCards.map((c) => {
              const index = visibleRoutes.findIndex((route) => route.id === c.id);
              const image = routeImages[index];
              const names = (c.route?.[lang] || c.route?.en || []);
              const routeTitle = c.id === 'dwarka-jamnagar-rajkot'
                ? (lang === 'gu' ? 'દ્વારકાથી રાજકોટની સફર' : 'Dwarka to Rajkot Trail')
                : names.length > 2
                  ? (lang === 'gu' ? `${names[0]} થી ${names[names.length - 1]}` : `${names[0]} to ${names[names.length - 1]} ${tx(COPY.routeTrail)}`)
                  : names.join(' → ');
              const detailHref = c.detail ? lp(plannerPath(c.detail)) : null;
              return (
                <article className="tp-route-card" key={c.id}>
                  <div className={'tp-route-image' + (!image ? ' tp-route-image-empty' : '')} style={image ? { backgroundImage: 'url("' + thumb(image) + '")' } : undefined}>
                    {!image ? <strong>{names[0]}{names.length > 1 ? ' → ' + names[names.length - 1] : ''}</strong> : null}
                    <span>{tx(PLAN_REGIONS.find((r) => r.id === c.region)?.label)}</span>
                    <b>{String(index + 1).padStart(2, '0')}</b>
                  </div>
                  <div className="tp-route-body">
                    <div className="tp-route-type">{c.detail ? tx(COPY.detail) : tx(COPY.routeOnly)}</div>
                    <h3>{routeTitle}</h3>
                    <p>{c.stops.length} {placeWord(c.stops.length, lang)} <span>·</span> {c.detail ? (lang === 'gu' ? 'વિગતવાર પ્લાન' : 'Detailed plan') : (lang === 'gu' ? 'નકશા રૂટ' : 'Map route')}</p>
                    <div className="tp-route-stops"><b>{tx(COPY.stopsLabel)}:</b> {names.join(' · ')}</div>
                    <div className="tp-route-links">
                      {detailHref ? <Link href={detailHref}>{tx(COPY.viewRoute)} <ArrowUpRight size={15}/></Link> : <a href={routeUrl(c.stops.map((slug) => destinationBySlug.get(slug)?.mapsQuery))} target="_blank" rel="noreferrer">{tx(COPY.viewRoute)} <ArrowUpRight size={15}/></a>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          {visibleRoutes.length === 0 ? <p className="tp-empty">{tx(COPY.noResults)}</p> : null}
          {visibleRoutes.length > 9 ? <button type="button" className="tp-view-more-routes" onClick={() => setShowAllRoutes((v) => !v)}>{showAllRoutes ? tx(COPY.viewNineRoutes) : `${tx(COPY.viewAllRoutes)} ${visibleRoutes.length} ${lang === 'gu' ? 'રૂટ્સ' : 'routes'}`} <ArrowUpRight size={15}/></button> : null}
        </section>


        <section className="tp-bottom-cta"><div><span>PLAN LESS. DISCOVER MORE.</span><h2>{tx(COPY.footerLine)}</h2></div><a href="#tp-ready" className="tp-button tp-button-light">{tx(COPY.start)} <ArrowRight size={17}/></a></section>
      </div>
    </main>
  );
}
