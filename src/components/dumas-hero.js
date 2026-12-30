'use client';

// Top section of the Dumas-layout pages: search, live weather, title and buttons.
import { useEffect, useState } from 'react';
import Link from './L';
import { useRouter } from 'next/navigation';
import { useLang } from '../lib/i18n';
import { useTrip } from '../lib/trip';
import { destPath, paths } from '../lib/paths';
import { mapsDirections, tp } from '../lib/format';
import { destinations } from '../data/destinations';
import { CITIES } from './cities';
import { LAYOUT } from './dumas-config';

const PAGES = [
  ...destinations.map((d) => ({ name: d.name, href: destPath(d.slug) })),
  ...CITIES.map((c) => ({ name: c.name, href: '/' + c.slug })),
];

async function share() {
  const url = window.location.href;
  const title = document.title;
  try {
    if (navigator.share) {
      await navigator.share({ title, url });
      return;
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
  }
  window.open('https://wa.me/?text=' + encodeURIComponent(title + ' ' + url), '_blank', 'noopener');
}

function Search() {
  const { tx, lp } = useLang();
  const router = useRouter();
  const [q, setQ] = useState('');
  const key = q.trim().toLowerCase();
  const hits = key ? PAGES.filter((p) => p.name.en.toLowerCase().includes(key) || p.name.gu.includes(key)).slice(0, 6) : [];
  const label = tx({ en: 'Search a place or city', gu: 'સ્થળ કે શહેર શોધો' });
  return (
    <form
      className="dhx-search"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (hits[0]) router.push(lp(hits[0].href));
      }}
    >
      <span aria-hidden="true">🔍</span>
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={label} aria-label={label} autoComplete="off" />
      {key ? (
        <ul>
          {hits.length ? (
            hits.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>{tp(tx(p.name))}</Link>
              </li>
            ))
          ) : (
            <li className="none">{tx({ en: 'No page found', gu: 'કોઈ પેજ મળ્યું નથી' })}</li>
          )}
        </ul>
      ) : null}
    </form>
  );
}

// Live weather from Open-Meteo (free for non-commercial use only; no key). A forecast model, not a weather station.

function Weather({ place, lat, lon }) {
  const { tx } = useLang();
  const [w, setW] = useState({});
  useEffect(() => {
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 8000);
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FKolkata&forecast_days=1`;
    fetch(url, { signal: stop.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((j) => {
        const v = [j?.current?.temperature_2m, j?.daily?.temperature_2m_max?.[0], j?.daily?.temperature_2m_min?.[0]];
        if (!v.every(Number.isFinite)) throw new Error('no data');
        const [now, max, min] = v.map(Math.round);
        setW({ now, max, min });
      })
      // Nothing is shown when the weather cannot be read, so no wrong number appears.
      .catch(() => setW({ failed: true }))
      .finally(() => clearTimeout(timer));
    return () => { clearTimeout(timer); stop.abort(); };
  }, [lat, lon]);
  if (w.failed) return null;
  const ready = w.now !== undefined;
  return (
    <a className="dhx-weather" href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">
      <b>☀️ {tx({ en: place.en + ' now', gu: place.gu + ', હાલમાં' })}: {ready ? w.now + '°C' : '…'}</b>
      <span>{ready ? tx({ en: `Today: high ${w.max}° / low ${w.min}°`, gu: `આજે: વધુમાં વધુ ${w.max}° / ઓછામાં ઓછું ${w.min}°` }) : tx({ en: 'Loading weather', gu: 'હવામાન આવી રહ્યું છે' })}</span>
      <small>{tx({ en: 'Weather data: Open-Meteo.com', gu: 'હવામાન માહિતી: Open-Meteo.com' })}</small>
    </a>
  );
}

export default function DumasHero({ d, image, tag, position, checked, onExplore }) {
  const { t, tx } = useLang();
  const { has, toggle } = useTrip();
  const inTrip = has(d.slug);
  return (
    <div className="dhx" style={image ? { backgroundImage: `url(${image})`, backgroundPosition: position } : undefined}>
      <div className="wrap">
        <div className="dhx-top">
          <nav className="crumb" aria-label={tx({ en: 'Breadcrumb', gu: 'બ્રેડક્રમ્બ' })}>
            <Link href={paths.home}>{t('nHome')}</Link> › <Link href={paths.destinations}>{t('nDest')}</Link> › {tp(tx(d.name))}
          </nav>
          <Search />
          <Weather {...LAYOUT[d.slug]} />
          <div className="dhx-tools">
            <button type="button" onClick={share} aria-label={t('share')} title={t('share')}>📤</button>
            <button type="button" onClick={() => window.print()} aria-label={t('printPage')} title={t('printPage')}>🖨️</button>
          </div>
        </div>
        <div className="dhx-title">
          <span className="chip">📍 {tp(tx(d.district))}, {tx({ en: 'Gujarat', gu: 'ગુજરાત' })}</span>
          <h1>{tp(tx(d.name))}</h1>
          <p>{tp(LAYOUT[d.slug].tagline ? tx(LAYOUT[d.slug].tagline) : tag)}</p>
          <div className="dhx-btns">
            <button type="button" className="main" onClick={onExplore}>⭐ {tx({ en: 'Explore Attractions', gu: 'જોવાલાયક સ્થળો' })}</button>
            <button type="button" className="white" onClick={() => toggle(d.slug)}>{inTrip ? '✓ ' + t('inTrip') : '♡ ' + t('addTrip')}</button>
            <a className="line" href={mapsDirections(d.mapsQuery)} target="_blank" rel="noopener noreferrer">🧭 {tx({ en: 'Get Directions', gu: 'રસ્તો જુઓ' })}</a>
          </div>
          <div className="dhx-foot">
            <small>🔎 {t('lastVerified')}: {checked}</small>
          </div>
        </div>
      </div>
    </div>
  );
}
