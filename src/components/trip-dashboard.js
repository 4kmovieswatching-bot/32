'use client';

import { useMemo } from 'react';
import Link from './L';
import MyTripPage from './mytrip';
import { useLang } from '../lib/i18n';
import { useTrip } from '../lib/trip';
import { getDestination } from '../data/destinations';
import { IMG, CARD_IMG, thumb } from '../lib/images';
import { paths, destPath } from '../lib/paths';
import { tripRouteSegments } from '../lib/format';
import { MapPin, CalendarDays, Users, Compass, ArrowUpRight, Plus, Route, Sparkles } from 'lucide-react';

export default function TripDashboardPage() {
  const { tx, lang, date } = useLang();
  const { trip, cityCount, info, origin, loaded } = useTrip();

  const selected = useMemo(
    () => trip.map(getDestination).filter(Boolean),
    [trip]
  );
  const routeQueries = selected.map((d) => d.mapsQuery).filter((q) => typeof q === 'string' && q.trim());
  const routeSegments = routeQueries.length ? tripRouteSegments(routeQueries, origin) : [];
  const regions = new Set(selected.map((d) => d.district?.en).filter(Boolean));
  const heroDestination = selected[0] || getDestination('saputara');
  const heroImage = heroDestination
    ? thumb(IMG[CARD_IMG[heroDestination.slug] || heroDestination.slug] || heroDestination.image)
    : IMG['cat-weekend'];
  const selectedLabel = (d) => lang === 'gu' ? d.name.gu : d.name.en;

  return (
    <>
      <main className="trip-dashboard-shell">
        <section className="td-welcome">
          <div className="td-welcome-copy">
            <span className="td-eyebrow"><Sparkles size={14} /> {tx({ en: 'YOUR PERSONAL GUJARAT TRAVEL DESK', gu: 'તમારું વ્યક્તિગત ગુજરાત ટ્રાવેલ ડેસ્ક' })}</span>
            <h1>{tx({ en: 'Your Gujarat, your journey.', gu: 'તમારું ગુજરાત, તમારી સફર.' })}</h1>
            <p>{tx({ en: 'Bring every destination, route and travel day together in one place.', gu: 'દરેક સ્થળ, રૂટ અને પ્રવાસના દિવસનું આયોજન એક જ જગ્યાએ કરો.' })}</p>
            <div className="td-welcome-actions">
              <Link className="td-primary" href={paths.plans}>{tx({ en: 'Explore trip plans', gu: 'ટ્રિપ પ્લાન જુઓ' })} <ArrowUpRight size={16} /></Link>
              <a className="td-secondary" href="#trip-builder">{tx({ en: 'Continue planning', gu: 'આયોજન ચાલુ રાખો' })}</a>
            </div>
          </div>
          <div className="td-welcome-photo" style={{ backgroundImage: `linear-gradient(90deg,rgba(9,25,44,.05),rgba(9,25,44,.08)),url("${heroImage || IMG['cat-weekend']}")` }}>
            <span>{tx({ en: 'Explore beyond the obvious', gu: 'જાણીતા સ્થળોથી આગળ પણ શોધો' })}</span>
          </div>
        </section>

        <section className="td-stat-grid" aria-label={tx({ en: 'Trip overview', gu: 'ટ્રિપની ઝલક' })}>
          <article className="td-stat"><span className="td-stat-icon"><MapPin size={18}/></span><strong>{loaded ? selected.length + cityCount : '—'}</strong><span>{tx({ en: 'Places in your trip', gu: 'તમારી ટ્રિપનાં સ્થળો' })}</span></article>
          <article className="td-stat"><span className="td-stat-icon"><Users size={18}/></span><strong>{loaded ? (info.trav || '—') : '—'}</strong><span>{tx({ en: 'Travellers', gu: 'પ્રવાસીઓ' })}</span></article>
          <article className="td-stat"><span className="td-stat-icon"><CalendarDays size={18}/></span><strong className="td-stat-date">{loaded && info.date ? date(info.date) : '—'}</strong><span>{tx({ en: 'Travel date', gu: 'પ્રવાસની તારીખ' })}</span></article>
          <article className="td-stat"><span className="td-stat-icon"><Compass size={18}/></span><strong>{loaded ? regions.size : '—'}</strong><span>{tx({ en: 'Regions selected', gu: 'પસંદ કરેલા વિસ્તાર' })}</span></article>
        </section>

        <section className="td-workspace">
          <div className="td-section-heading">
            <div><span className="td-eyebrow">{tx({ en: 'YOUR TRAVEL WORKSPACE', gu: 'તમારું ટ્રાવેલ વર્કસ્પેસ' })}</span><h2>{tx({ en: 'Your journey at a glance', gu: 'તમારી સફર એક નજરમાં' })}</h2></div>
            <Link href={paths.plans}>{tx({ en: 'Find more places', gu: 'વધુ સ્થળો શોધો' })} <ArrowUpRight size={15}/></Link>
          </div>

          <div className="td-main-grid">
            <article className="td-map-card">
              <div className="td-map-art">
                <div className="td-map-grid"></div>
                <span className="td-map-pin td-pin-one"><MapPin size={19}/></span>
                <span className="td-map-pin td-pin-two"><MapPin size={19}/></span>
                <span className="td-map-pin td-pin-three"><MapPin size={19}/></span>
                <div className="td-map-label"><Route size={15}/> {tx({ en: 'ROUTE OVERVIEW', gu: 'તમારો રૂટ' })}</div>
              </div>
              <div className="td-map-content">
                <div><h3>{tx({ en: 'Trip map & directions', gu: 'ટ્રિપ મેપ અને દિશાઓ' })}</h3><p>{selected.length ? tx({ en: `${selected.length} destination places selected. Open Google Maps for actual directions; the preview above is illustrative.`, gu: `${selected.length} સ્થળો પસંદ કર્યાં છે. Google Maps માં તમારો રૂટ જુઓ.` }) : tx({ en: 'Add destinations to build your route. Your saved City Explorer stops remain available below.', gu: 'રૂટ બનાવવા સ્થળો ઉમેરો. City Explorer માં સેવ કરેલાં સ્થળો પણ નીચે ઉપલબ્ધ રહેશે.' })}</p></div>
                {routeSegments.length ? <div className="td-route-links">{routeSegments.map((leg, i) => <a key={i} href={leg.url} target="_blank" rel="noopener noreferrer">{routeSegments.length > 1 ? `Open route · ${i + 1}/${routeSegments.length}` : tx({ en: 'Open in Google Maps', gu: 'Google Maps માં ખોલો' })} <ArrowUpRight size={14}/></a>)}</div> : <Link className="td-text-link" href={paths.plans}>{tx({ en: 'Choose destinations', gu: 'સ્થળો પસંદ કરો' })} <ArrowUpRight size={14}/></Link>}
              </div>
            </article>

            <article className="td-coverage-card">
              <span className="td-eyebrow">{tx({ en: 'TRIP COVERAGE', gu: 'ટ્રિપ કવરેજ' })}</span>
              <h3>{tx({ en: 'Make every travel day count.', gu: 'પ્રવાસનો દરેક દિવસ ઉપયોગી બનાવો.' })}</h3>
              <p>{tx({ en: 'Build a balanced route with main attractions, nearby discoveries and optional stops — without rushing.', gu: 'મુખ્ય આકર્ષણો, નજીકનાં સ્થળો અને વૈકલ્પિક સ્ટોપ સાથે સંતુલિત રૂટ બનાવો.' })}</p>
              <div className="td-coverage-list"><span><i className="td-dot td-dot-main"></i>{tx({ en: 'Main destinations', gu: 'મુખ્ય સ્થળો' })}</span><span><i className="td-dot td-dot-near"></i>{tx({ en: 'Nearby places', gu: 'નજીકનાં સ્થળો' })}</span><span><i className="td-dot td-dot-optional"></i>{tx({ en: 'Optional stops', gu: 'વૈકલ્પિક સ્થળો' })}</span></div>
              <Link className="td-text-link" href={paths.plans}>{tx({ en: 'Explore destinations', gu: 'સ્થળો શોધો' })} <ArrowUpRight size={14}/></Link>
            </article>
          </div>
        </section>

        <section className="td-selected-section">
          <div className="td-section-heading"><div><span className="td-eyebrow">{tx({ en: 'SELECTED DESTINATIONS', gu: 'પસંદ કરેલાં સ્થળો' })}</span><h2>{tx({ en: 'Places on your journey', gu: 'તમારી સફરનાં સ્થળો' })}</h2></div><span className="td-count">{selected.length + cityCount} {tx({ en: 'places', gu: 'સ્થળો' })}</span></div>
          {selected.length ? <div className="td-place-grid">{selected.slice(0, 4).map((d) => {
            const image = thumb(IMG[CARD_IMG[d.slug] || d.slug] || d.image);
            return <Link href={destPath(d.slug)} className="td-place-card" key={d.slug}><span className="td-place-image" style={image ? { backgroundImage: `url("${image}")` } : undefined}></span><span className="td-place-info"><strong>{selectedLabel(d)}</strong><small>{lang === 'gu' ? d.district?.gu : d.district?.en}</small></span><ArrowUpRight size={16}/></Link>;
          })}</div> : <div className="td-empty"><MapPin size={22}/><div><strong>{tx({ en: 'Your trip is ready for its first destination.', gu: 'તમારી ટ્રિપમાં પહેલું સ્થળ ઉમેરો.' })}</strong><p>{tx({ en: 'Start with a curated route or choose from 61 Gujarat destinations.', gu: 'Curated route પસંદ કરો અથવા ગુજરાતનાં 61 સ્થળોમાંથી પસંદગી કરો.' })}</p></div><Link href={paths.plans}><Plus size={15}/>{tx({ en: 'Explore plans', gu: 'પ્લાન જુઓ' })}</Link></div>}
          {selected.length > 4 ? <p className="td-more-note">+ {selected.length - 4} {tx({ en: 'more destinations are included in your trip editor below.', gu: 'વધુ સ્થળો નીચેના ટ્રિપ એડિટરમાં છે.' })}</p> : null}
        </section>
      </main>
      <details id="trip-builder" className="td-manager">
        <summary><span><small>{tx({ en: 'EDIT YOUR JOURNEY', gu: 'તમારી સફરમાં ફેરફાર કરો' })}</small><strong>{tx({ en: 'Trip details & place manager', gu: 'ટ્રિપની વિગતો અને સ્થળોનું આયોજન' })}</strong><em>{tx({ en: 'Open to add or remove places, set dates and manage saved city stops.', gu: 'સ્થળો ઉમેરવા-દૂર કરવા, તારીખ નક્કી કરવા અને City Explorer stops મેનેજ કરવા ખોલો.' })}</em></span><b>{tx({ en: 'Manage trip', gu: 'ટ્રિપ મેનેજ કરો' })} <ArrowUpRight size={16}/></b></summary>
        <div className="td-manager-content"><MyTripPage /></div>
      </details>
    </>
  );
}
