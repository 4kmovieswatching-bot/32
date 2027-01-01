'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CalendarDays, MapPin, MapPinned } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { getTripPlan } from '../data/trip-planner-trips';
import { destinations } from '../data/destinations';
import { destPath } from '../lib/paths';

const copy = {
  back: { en: 'All trips and routes', gu: 'બધા પ્રવાસ અને રૂટ્સ' },
  days: { en: 'DAYS', gu: 'દિવસ' },
  places: { en: 'PLACES', gu: 'સ્થળો' },
  itinerary: { en: 'YOUR JOURNEY', gu: 'તમારી સફર' },
  map: { en: 'Open this day in Google Maps', gu: 'આ દિવસનો રૂટ Google Maps માં ખોલો' },
  budget: { en: 'Budget notes', gu: 'બજેટ નોંધ' },
  budgetCalculator: { en: 'Open Budget Calculator', gu: 'બજેટ કેલ્ક્યુલેટર ખોલો' },
  budgetPending: { en: 'A verified total budget is not available for this itinerary yet. Check current ticket rates and add your own transport, stay and food costs before travelling.', gu: 'આ પ્રવાસ માટે ચકાસેલું કુલ બજેટ હજી ઉપલબ્ધ નથી. પ્રવાસ પહેલાં હાલની ટિકિટ ફી તપાસો અને મુસાફરી, રહેવા તથા જમવાના તમારા ખર્ચ ઉમેરો.' },
  note: { en: 'Before you go', gu: 'પ્રવાસ પહેલાં ધ્યાનમાં રાખો' },
  place: { en: 'Explore place', gu: 'સ્થળની વિગત' },
  fullMap: { en: 'Open full route in Google Maps', gu: 'આખો રૂટ Google Maps માં ખોલો' },
  customize: { en: 'Customize this itinerary', gu: 'આ પ્રવાસ તમારી રીતે ગોઠવો' },
  suggested: { en: 'SUGGESTED ITINERARY', gu: 'સૂચિત પ્રવાસ કાર્યક્રમ' },
  disclaimer: { en: 'This is a suggested route, not an official or live-optimized itinerary. Confirm opening hours, permits, weather and local access before travelling.', gu: 'આ સૂચિત રૂટ છે, સત્તાવાર અથવા લાઇવ ઑપ્ટિમાઇઝ કરેલો પ્રવાસ કાર્યક્રમ નથી. પ્રવાસ પહેલાં સમય, પરમિટ, હવામાન અને સ્થાનિક પ્રવેશની ખાતરી કરો.' },
  routeMap: { en: 'ROUTE OVERVIEW', gu: 'રૂટનો નકશો' },
  mapHint: { en: 'Explore the places included in this trip. Open the full route for turn-by-turn directions.', gu: 'આ પ્રવાસમાં સામેલ સ્થળો નકશા પર જુઓ. વળાંક પ્રમાણેના માર્ગ માટે આખો રૂટ ખોલો.' },
  stops: { en: 'stops on this trip', gu: 'સ્થળો આ પ્રવાસમાં' },
};

const tx = (value, lang) => value && typeof value === 'object' ? (value[lang] ?? value.en ?? '') : (value ?? '');

export function TripPlannerDetailPage({ slug }) {
  const { lang, lp } = useLang();
  const plan = getTripPlan(slug);
  if (!plan) return null;
  const bySlug = new Map(destinations.map((d) => [d.slug, d]));
  const allQueries = plan.destinations.map((key) => bySlug.get(key)?.mapsQuery).filter(Boolean);
  const fullMap = allQueries.length > 1
    ? 'https://www.google.com/maps/dir/?' + new URLSearchParams({ api: '1', origin: allQueries[0], destination: allQueries[allQueries.length - 1], travelmode: 'driving', ...(allQueries.length > 2 ? { waypoints: allQueries.slice(1, -1).join('|') } : {}) }).toString()
    : allQueries.length ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(allQueries[0]) : 'https://www.google.com/maps';
  const mapQuery = allQueries.length ? allQueries.join(' to ') : 'Gujarat';
  const mapEmbed = 'https://maps.google.com/maps?q=' + encodeURIComponent(mapQuery) + '&output=embed';

  return (
    <main className="tp-detail">
      <div className="tp-detail-hero">
        <div className="tp-detail-shell">
          <Link className="tp-detail-back" href={lp('/trip-planner')}><ArrowLeft size={16}/>{tx(copy.back, lang)}</Link>
          <span className="tp-detail-kicker">{tx(copy.suggested, lang)} · {tx(plan.region, lang)}</span>
          <h1>{tx(plan.title, lang)}</h1>
          <p>{tx(plan.summary, lang)}</p>
          <div className="tp-detail-meta">
            <span><CalendarDays size={16}/>{plan.days} {tx(copy.days, lang)}</span>
            <span><MapPin size={16}/>{plan.destinations.length} {tx(copy.places, lang)}</span>
          </div>
          <div className="tp-detail-hero-actions"><a className="tp-detail-primary" href={fullMap} target="_blank" rel="noreferrer">{tx(copy.fullMap, lang)} <ArrowUpRight size={17}/></a><Link className="tp-detail-secondary" href={lp('/trip-planner/build?plan='+plan.slug)}>{tx(copy.customize, lang)} <ArrowUpRight size={16}/></Link></div>
        </div>
      </div>
      <div className="tp-detail-shell tp-detail-content">
        <div className="tp-detail-section-heading">
          <span>{tx(copy.itinerary, lang)}</span>
          <h2>{lang === 'gu' ? 'દિવસ પ્રમાણે પ્રવાસ' : 'Explore day by day'}</h2>
        </div>
        <div className="tp-detail-layout">
          <div className="tp-detail-days">
            {plan.schedule.map((day, index) => (
              <section className="tp-detail-day" key={index}>
                <div className="tp-detail-day-number">{String(index + 1).padStart(2, '0')}</div>
                <div className="tp-detail-day-main">
                  <h3>{tx(day.title, lang)}</h3>
                  <div className="tp-detail-stops">
                    {day.stops.map((stop, stopIndex) => {
                      const place = bySlug.get(stop.destination);
                      return (
                        <article className="tp-detail-stop" key={stop.destination + '-' + stopIndex}>
                          <div className="tp-detail-stop-dot">{stopIndex + 1}</div>
                          <div className="tp-detail-stop-copy">
                            <h4>{tx(stop.text, lang)}</h4>
                            {place?.summary ? <p>{tx(place.summary, lang)}</p> : null}
                            {Array.isArray(stop.details) ? stop.details.map((detail, detailIndex) => <p className="tp-detail-small-note" key={detailIndex}>{tx(detail, lang)}</p>) : null}
                            {place ? <Link href={lp(destPath(place.slug))}>{tx(copy.place, lang)} <ArrowUpRight size={13}/></Link> : null}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                  {Array.isArray(day.notes) && day.notes.length ? <div className="tp-detail-notes">{day.notes.map((note, i) => <p key={i}>{tx(note, lang)}</p>)}</div> : null}
                  {day.routeUrl ? <a className="tp-detail-map-link" href={day.routeUrl} target="_blank" rel="noreferrer"><MapPinned size={15}/>{tx(copy.map, lang)} <ArrowUpRight size={14}/></a> : null}
                </div>
              </section>
            ))}
          </div>
          <aside className="tp-detail-map-panel">
            <div className="tp-detail-map-heading">
              <span>{tx(copy.routeMap, lang)}</span>
              <h3>{tx(plan.title, lang)}</h3>
              <p>{plan.destinations.length} {tx(copy.stops, lang)}</p>
            </div>
            <div className="tp-detail-map-frame">
              <iframe
                title={lang === 'gu' ? 'પ્રવાસનો નકશો' : 'Trip route map'}
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <p className="tp-detail-map-hint">{tx(copy.mapHint, lang)}</p>
            <a className="tp-detail-map-cta" href={fullMap} target="_blank" rel="noreferrer"><MapPinned size={16}/>{tx(copy.fullMap, lang)} <ArrowUpRight size={15}/></a>
          </aside>
        </div>
        <section className="tp-detail-info">
          <span>{tx(copy.budget, lang)}</span>
          <ul>{plan.budget?.items?.length ? plan.budget.items.map((item, i) => <li key={i}>{tx(item, lang)}</li>) : <li>{tx(copy.budgetPending, lang)}</li>}</ul>
          <Link className="tp-detail-budget-cta" href={lp('/budget-calculator')}>{tx(copy.budgetCalculator, lang)} <ArrowUpRight size={15}/></Link>
        </section>
        {plan.note ? <section className="tp-detail-info">
          <span>{tx(copy.note, lang)}</span>
          <p>{tx(plan.note, lang)}</p>
        </section> : null}
        <p className="tp-detail-disclaimer">{tx(copy.disclaimer, lang)}</p>
        <Link className="tp-detail-back-bottom" href={lp('/trip-planner')}><ArrowLeft size={16}/>{tx(copy.back, lang)}</Link>
      </div>
    </main>
  );
}
