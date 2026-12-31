'use client';

// Home page: hero + search, category tiles, trust strip, popular destinations.
import { useEffect, useState } from 'react';
import Link from './L';
import { useRouter } from 'next/navigation';
import { useLang } from '../lib/i18n';
import { CalIcon } from './cal';
import { useTrip } from '../lib/trip';
import { IMG, CARD_IMG, CARD_STYLE, thumb } from '../lib/images';
import { tp } from '../lib/format';
import { destPath, paths } from '../lib/paths';
import { destinations } from '../data/destinations';
import { cards, cats, trust } from '../data/home';
import { districts, regions } from '../data/districts';
import { DistrictCard } from './districts';
import { HOME_CITIES } from './cities';

// Region of a destination for the dropdown groups. Diu (Union Territory) is on the Saurashtra coast.
function regionOf(d) {
  const en = d.district.en;
  const hit = districts.find((x) => x.name.en === en) || districts.find((x) => x.name.en === en.split(' / ')[0]);
  if (hit) return hit.region;
  return /^Diu/.test(en) ? 'saurashtra' : null;
}

function Hero() {
  const { t, tx, lp } = useLang();
  const { setInfo } = useTrip();
  const router = useRouter();
  const [slug, setSlug] = useState('');
  const [when, setWhen] = useState('');
  const [today, setToday] = useState('');
  // Build the date in local time (not UTC) so the minimum date is correct in India too.
  useEffect(() => {
    const now = new Date();
    const localToday = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    setToday(localToday);
  }, []);
  const [trav, setTrav] = useState('');

  function onSubmit(e) {
    e.preventDefault();
    if (when && today && when < today) {
      setWhen('');
      return;
    }
    setInfo({ date: when, trav });
    router.push(lp(slug ? destPath(slug) : paths.destinations));
  }

  return (
    <>
      <section className="hero3" aria-label="Hero">
        <div className="hbg" role="img" aria-label="Gujarat – Statue of Unity, Somnath, Gir lion and the Rann of Kutch" style={{ backgroundImage: `url(${IMG.hero})` }} />
        <div className="hpanel">
          <h1>
            {t('h1')}
            <em>{t('h2')}</em>
          </h1>
          <Link className="btn" href={paths.destinations}>
            {t('now')} →
          </Link>
        </div>
      </section>
      <div className="wrap">
        <form className="sbar" onSubmit={onSubmit}>
          <label className="seg">
            <span aria-hidden="true">📍</span>
            <select value={slug} onChange={(e) => setSlug(e.target.value)} aria-label={t('searchLabel')}>
              <option value="">{t('searchLabel')}</option>
              {regions.map((r) => {
                const list = destinations.filter((d) => regionOf(d) === r.id);
                return list.length ? (
                  <optgroup key={r.id} label={tx(r.name)}>
                    {list.map((d) => (
                      <option key={d.slug} value={d.slug}>
                        {tp(tx(d.name))}
                      </option>
                    ))}
                  </optgroup>
                ) : null;
              })}
            </select>
          </label>
          <label className="seg">
            <CalIcon />
            <input type="date" className={when ? '' : 'is-empty'} value={when} min={today || undefined} onChange={(e) => setWhen(e.target.value)} aria-label={t('when')} />
            {when ? null : <span className="date-hint" aria-hidden="true">{tx({ en: 'Select date', gu: 'તારીખ પસંદ કરો' })}</span>}
          </label>
          <label className="seg">
            <span aria-hidden="true">👥</span>
            <select value={trav} onChange={(e) => setTrav(e.target.value)} aria-label={t('trav')}>
              <option value="">{t('trav')}</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {n} {t(n > 1 ? 'travs' : 'trav1')}
                </option>
              ))}
            </select>
          </label>
          <button type="submit">🔍 {t('searchBtn')}</button>
        </form>
      </div>
    </>
  );
}

export default function HomePage() {
  const { t, tx, lp } = useLang();
  const [paused, setPaused] = useState(false);
  return (
    <>
      <Hero />
      <div className="wrap">
        <section
          className={'category-carousel' + (paused ? ' is-paused' : '')}
          aria-label={t('categories') || 'Explore categories'}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
          }}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div className="category-track">
            {[0, 1].map((copy) => (
              <div className="category-set" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
                {cats.map((c) => {
                  const isAi = c.id === 'assistant';
                  const noImg = !c.img && !isAi;
                  return (
                    <Link
                      key={`${copy}-${c.id}`}
                      className={'tile' + (isAi ? ' ai' : '') + (noImg ? ' noimg' : '')}
                      href={c.href}
                      tabIndex={copy === 1 ? -1 : undefined}
                    >
                      <div className="im" style={c.img && IMG[c.img] && !isAi ? { backgroundImage: `url(${thumb(IMG[c.img])})` } : undefined}>
                        {isAi ? <img src={IMG[c.img]} alt="" loading="eager" decoding="async" /> : noImg ? '🌆' : ''}
                      </div>
                      <span className="ic" aria-hidden="true">{c.icon}</span>
                      <div className="lb">{tp(tx(c.label))}</div>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        <div className="trust">
          {trust.map((i) => (
            <div className="it" key={i.t.en}>
              <span className="i" aria-hidden="true">
                {i.icon}
              </span>
              <span>
                <b>{tp(tx(i.t))}</b>
                {tp(tx(i.d))}
              </span>
            </div>
          ))}
        </div>

        <div className="ph-head">
          <div>
            <h2>{t('popularDestinations')}</h2>
            <p>{t('popSub')}</p>
          </div>
          <Link className="btn out" href={paths.destinations}>
            {t('viewAll')} →
          </Link>
        </div>
        <section className="category-carousel popular-carousel" aria-label={t('popularDestinations')}>
          <div className="category-track">
            {[0, 1].map((copy) => (
              <div className="category-set" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
                {cards.map((c) => {
                  const im = thumb(IMG[CARD_IMG[c.slug] || c.img]);
                  return (
                    <Link key={c.slug} className={'tile' + (im ? '' : ' noimg')} href={destPath(c.slug)} tabIndex={copy === 1 ? -1 : undefined}>
                      <div className="im" style={im ? { backgroundImage: `url(${im})`, ...CARD_STYLE[c.slug] } : undefined} />
                      <span className="ic" aria-hidden="true">📍</span>
                      <div className="lb">
                        {tp(tx(c.name))}
                        <small>{tp(tx(c.tag))}</small>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        <div className="ph-head">
          <div>
            <h2>{tx({ en: 'Explore by City', gu: 'શહેર પ્રમાણે એક્સપ્લોર' })}</h2>
            <p>{tx({ en: 'Day-wise city guides with food and budget estimates', gu: 'ફૂડ અને બજેટ અંદાજ સાથે દિવસ પ્રમાણે સિટી ગાઇડ' })}</p>
          </div>
          <Link className="btn out" href="/cities">
            {tx({ en: 'View all cities', gu: 'બધા શહેર જુઓ' })} →
          </Link>
        </div>
        <section className="category-carousel popular-carousel" aria-label={tx({ en: 'Explore by City', gu: 'શહેર પ્રમાણે એક્સપ્લોર' })}>
          <div className="category-track" style={{ animationDuration: (38 * HOME_CITIES.length) / cards.length + 's' }}>
            {[0, 1].map((copy) => (
              <div className="category-set" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
                {HOME_CITIES.map((c) => (
                  <Link key={c.slug} className="card go home-city" href={lp('/' + c.slug)} tabIndex={copy === 1 ? -1 : undefined}>
                    <img src={c.image.src} alt={tx(c.name)} width={c.image.w} height={c.image.h} style={{ aspectRatio: c.image.full ? '3 / 2' : '16 / 9' }} />
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </section>

        <div className="ph-head">
          <div>
            <h2>{tx({ en: 'Explore by district', gu: 'જિલ્લા પ્રમાણે ફરો' })}</h2>
            <p>{tx({ en: 'Find places to visit in each district', gu: 'દરેક જિલ્લામાં ફરવા જેવાં સ્થળો શોધો' })}</p>
          </div>
          <Link className="btn out" href="/districts">
            {tx({ en: 'View all districts', gu: 'બધા જિલ્લા જુઓ' })} →
          </Link>
        </div>
        <section className="category-carousel popular-carousel" aria-label={tx({ en: 'Explore by district', gu: 'જિલ્લા પ્રમાણે ફરો' })}>
          <div className="category-track" style={{ animationDuration: (38 * 5) / cards.length + 's' }}>
            {[0, 1].map((copy) => (
              <ul className="category-set district-home" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
                {['surat', 'dang', 'valsad', 'narmada', 'kutch'].map((id) => (
                  <DistrictCard key={id} d={districts.find((d) => d.id === id)} tabIndex={copy === 1 ? -1 : undefined} />
                ))}
              </ul>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
