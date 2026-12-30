'use client';

// Main and nearby attraction cards (Dumas layout). Pictures are listed in dumas-config.js.
import { useState } from 'react';
import Link from './L';
import { useLang } from '../lib/i18n';
import { mapsSearch, tp } from '../lib/format';
import { LAYOUT, NEARBY_PHOTOS } from './dumas-config';

const ICONS = ['📍', '🏞️', '🌅', '⭐'];
const DUMAS_ICONS = ['🏖️', '🛕', '🌅', '🍽️'];

// Surat's supplied filenames use descriptive "and" wording, so keep explicit
// exact mappings rather than relying on the generic title-to-slug conversion.
const SURAT_CITY_PHOTOS = {
  'Surat Castle (Old Fort)': 'surat-castle-old-fort.webp',
  'Gopi Talav & Lakefront': 'gopi-talav-and-lakefront.webp',
  'Dutch & Armenian Cemeteries': 'dutch-and-armenian-cemeteries.webp',
  'Chintamani Jain Temple': 'chintamani-jain-temple.webp',
  'Science Centre Surat & Planetarium': 'science-centre-surat-and-planetarium.webp',
  'Sardar Vallabhbhai Patel Museum (at Science Centre)': 'sardar-vallabhbhai-patel-museum-at-science-centre.webp',
  'Tapi Riverfront & Cable-Stayed Bridge': 'tapi-riverfront-and-cable-stayed-bridge.webp',
  'Sarthana Nature Park': 'sarthana-nature-park.webp',
};

// Icon for each nearby place, matched by the start of the English name.
const NEARBY = [['Surat City', '🏰'], ['Sneh Rashmi', '🌳'], ['Suvali', '🏖️'], ['Hazira', '⚓'], ['Ubharat', '🌴'], ['Science', '🔭'], ['Chintamani', '🛕'], ['Sarthana', '🦌'], ['Bardoli', '🏛️']];

// Build the agreed flat filename inside public/images/. Destination images stay separate from City Explorer folders.
function imageSlug(value) {
  return String(value || '')
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function attractionPhoto(destination, name, type) {
  const attraction = imageSlug(name);
  const folder = type === 'att' ? 'main-attractions' : 'nearby-attractions';
  return attraction ? `/images/destinations/${destination}/${folder}/${attraction}.webp` : null;
}

function legacyAttractionPhoto(destination, name, type) {
  const attraction = imageSlug(name);
  return attraction ? `/images/${destination}-${type}-${attraction}.webp` : null;
}

// The moving row of cards. cards: [{ label, sub, icon, photo, href, internal }]. Without a photo a card shows only icon and name.
function CardRow({ cards, manual = false }) {
  const [paused, setPaused] = useState(false);
  const { tx } = useLang();
  // Up to 4 cards fit on one screen: show each once, without moving.
  const slide = cards.length > 4;
  const set = [];
  while (slide && set.length < 8) cards.forEach((c) => set.push({ ...c, extra: set.length >= cards.length }));

  const tile = (c, n, hidden) => {
    const Tag = c.internal ? Link : 'a';
    return (
      <Tag
        key={n}
        className={c.photo ? 'tile' : 'tile plain'}
        href={c.href}
        {...(c.internal ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
        tabIndex={hidden || c.extra ? -1 : undefined}
        aria-hidden={c.extra ? 'true' : undefined}
      >
        {c.photo ? (
          <div className="im">
            <img
              src={c.photo}
              data-fallback={c.fallback || undefined}
              alt=""
              loading="lazy"
              onError={(event) => {
                const image = event.currentTarget;
                const fallback = image.dataset.fallback;
                if (fallback && image.src !== new URL(fallback, window.location.href).href) {
                  image.dataset.fallback = '';
                  image.src = fallback;
                  return;
                }
                const tileElement = image.closest('.tile');
                image.parentElement?.remove();
                tileElement?.classList.add('plain');
              }}
            />
          </div>
        ) : null}
        <span className="ic" aria-hidden="true">{c.icon}</span>
        <div className="lb">
          {c.label}
          {c.sub ? <small>{c.sub}</small> : null}
          <span className="maplink">📍 {tx({ en: 'Map', gu: 'નકશો' })} ↗</span>
        </div>
      </Tag>
    );
  };

  if (manual) {
    return (
      <div className="category-carousel manual-carousel">
        <div className="category-track">
          <div className="category-set">
            {cards.map((c, n) => tile(c, n, false))}
          </div>
        </div>
      </div>
    );
  }

  if (!slide) return <div className="cardgrid">{cards.map((c, n) => tile(c, n, false))}</div>;

  return (
    <div
      className={'category-carousel' + (paused ? ' is-paused' : '')}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="category-track" style={{ animationDuration: set.length * 6 + 's' }}>
        {[0, 1].map((copy) => (
          <div className="category-set" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
            {set.map((c, n) => tile(c, n, copy === 1))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DumasCards({ slug, fact }) {
  const page = LAYOUT[slug];
  const { tx, txs } = useLang();
  if (!fact.items) return null;
  const cards = txs(fact.items).map((name, i) => {
    const englishName = fact.items.en[i];
    const suratPhoto = slug === 'surat-city' ? SURAT_CITY_PHOTOS[englishName] : null;
    const automaticPhoto = suratPhoto
      ? `/images/destinations/surat-city/main-attractions/${suratPhoto}`
      : attractionPhoto(slug, englishName, 'att');
    const legacyAutomaticPhoto = legacyAttractionPhoto(slug, englishName, 'att');
    const legacyPhoto = (Object.entries(page.cards || {}).find(([start]) => englishName.startsWith(start)) || [])[1];
    const isDumas = slug === 'dumas-beach';
    return {
      label: tp(name),
      icon: (isDumas ? DUMAS_ICONS : ICONS)[i % 4],
      // Dumas already has explicit folder mappings; other destinations prefer
      // the folder convention and fall back to their existing flat /images files.
      photo: isDumas ? legacyPhoto : (automaticPhoto || legacyPhoto || legacyAutomaticPhoto),
      fallback: !isDumas && slug !== 'surat-city' ? (legacyPhoto || legacyAutomaticPhoto) : null,
      href: (fact.mapsUrl && fact.mapsUrl[i]) || mapsSearch(englishName + ', ' + page.near),
    };
  });
  return (
    <section id="x-attractions" className="dcards">
      <h2>⭐ {tx({ en: 'Main attractions', gu: 'મુખ્ય આકર્ષણો' })}</h2>
      <CardRow cards={cards} manual={slug === 'surat-city'} />
    </section>
  );
}

export function DumasNearby({ slug, list }) {
  const { tx, t } = useLang();
  if (!list.length) return <p className="muted">{t('pendingText')}</p>;
  const makeCards = (items) => items.map((n) => {
    // "Suvali Beach (~28 km, indicative)" -> name on top, distance on the small line.
    const split = (v) => {
      const m = v.match(/^(.*?)\s*\((.*)\)\s*$/);
      return m ? [m[1], m[2]] : [v, ''];
    };
    const [name, dist] = split(tx(n.n));
    const [en] = split(n.n.en);
    const found = NEARBY.find(([start]) => en.startsWith(start)) || [en, '📍'];
    return {
      label: tp(name),
      sub: dist ? tp(dist) : '',
      icon: found[1],
      photo: attractionPhoto(slug, en, 'near') || legacyAttractionPhoto(slug, en, 'near') || NEARBY_PHOTOS[en],
      fallback: legacyAttractionPhoto(slug, en, 'near') || NEARBY_PHOTOS[en] || null,
      // Every card opens Google Maps; the Surat City card shows the castle, so it points there.
      href: mapsSearch((en === 'Surat City Heritage' ? 'Surat Castle, Surat' : en) + ', Gujarat, India'),
    };
  });
  const nearbyCards = makeCards(list.filter((n) => n.group !== 'extended'));
  const extendedCards = makeCards(list.filter((n) => n.group === 'extended'));
  const allNearbyCards = [...nearbyCards, ...extendedCards];
  return (
    <div className="dcards dnear">
      {allNearbyCards.length ? <CardRow cards={allNearbyCards} manual /> : null}
    </div>
  );
}
