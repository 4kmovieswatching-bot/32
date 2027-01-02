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
import { planCards } from '../data/trip-planner-plan-cards';
import { tripPlans } from '../data/trip-planner-trips';

// Festival dates verified against the linked official Gujarat Tourism event pages.
const HOME_EVENTS = [
  {
    id: 'rann-utsav',
    title: { en: 'Rann Utsav', gu: 'રણ ઉત્સવ' },
    place: { en: 'Dhordo, Kutch', gu: 'ધોરડો, કચ્છ' },
    date: { en: '1 November 2026 – 7 March 2027', gu: '1 નવેમ્બર 2026 – 7 માર્ચ 2027' },
    note: { en: 'Official 2026–27 festival season', gu: 'સત્તાવાર 2026–27 ઉત્સવ સીઝન' },
    ends: '2027-03-07',
    url: 'https://gujarattourism.com/fair-and-festival/rann-utsav.html',
    tone: 'rann',
  },
  {
    id: 'uttarayan',
    title: { en: 'Uttarayan', gu: 'ઉત્તરાયણ' },
    place: { en: 'Across Gujarat', gu: 'સમગ્ર ગુજરાતમાં' },
    date: { en: '14 January 2027', gu: '14 જાન્યુઆરી 2027' },
    note: { en: 'Makar Sankranti celebration across Gujarat', gu: 'સમગ્ર ગુજરાતમાં મકર સંક્રાંતિની ઉજવણી' },
    ends: '2027-01-14',
    url: 'https://gujarattourism.com/fair-and-festival/international-kite-festival.html',
    tone: 'kite',
  },
  {
    id: 'international-kite-festival',
    title: { en: 'International Kite Festival', gu: 'આંતરરાષ્ટ્રીય પતંગ મહોત્સવ' },
    place: { en: 'Ahmedabad', gu: 'અમદાવાદ' },
    date: { en: '10–15 January 2027', gu: '10–15 જાન્યુઆરી 2027' },
    note: { en: 'Six-day festival at the official Ahmedabad venue', gu: 'અમદાવાદના સત્તાવાર સ્થળે છ દિવસનો મહોત્સવ' },
    ends: '2027-01-15',
    url: 'https://ikf.gujarattourism.com/',
    tone: 'kite',
  },
  {
    id: 'surat-litfest',
    title: { en: 'Surat LitFest', gu: 'સુરત લિટફેસ્ટ' },
    place: { en: 'Science Centre, Citylight, Surat', gu: 'સાયન્સ સેન્ટર, સિટી લાઇટ, સુરત' },
    date: { en: '8–10 January 2027 · 10 AM–6 PM', gu: '8–10 જાન્યુઆરી 2027 · સવારે 10–સાંજે 6' },
    note: { en: 'Three days of literature, conversations, arts and cultural programmes; free entry.', gu: 'સાહિત્ય, ચર્ચા, કલા અને સાંસ્કૃતિક કાર્યક્રમોના ત્રણ દિવસ; પ્રવેશ નિઃશુલ્ક.' },
    ends: '2027-01-10',
    url: 'https://srtlitfest.com/',
    tone: 'culture',
  },
  {
    id: 'somnath-mahotsav',
    title: { en: 'Somnath Mahotsav', gu: 'સોમનાથ મહોત્સવ' },
    place: { en: 'Somnath', gu: 'સોમનાથ' },
    date: { en: '5–6 March 2027', gu: '5–6 માર્ચ 2027' },
    note: { en: 'A cultural and devotional celebration at the sacred Somnath destination.', gu: 'પવિત્ર સોમનાથ ખાતે સાંસ્કૃતિક અને ભક્તિમય ઉજવણી.' },
    ends: '2027-03-06',
    url: 'https://www.incredibleindia.gov.in/en/festivals-and-events/gujarat/somnath-mahotsav-2027',
    tone: 'culture',
  },
];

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
          <div className="sbar-stats" aria-label={tx({ en: 'Trip and route totals', gu: 'પ્રવાસ અને રૂટની સંખ્યા' })}>
            <span><b>{tripPlans.length}</b> {tx({ en: 'ready trips', gu: 'તૈયાર પ્રવાસ' })}</span>
            <span><b>{planCards.length}</b> {tx({ en: 'routes', gu: 'રૂટ્સ' })}</span>
          </div>
        </form>
      </div>
    </>
  );
}

export default function HomePage() {
  const { t, tx, lp } = useLang();
  const [paused, setPaused] = useState(false);
  const [todayKey, setTodayKey] = useState('');
  const [eventsPaused, setEventsPaused] = useState(false);
  useEffect(() => {
    const now = new Date();
    setTodayKey(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`);
  }, []);
  const activeEvents = HOME_EVENTS.filter((event) => todayKey && todayKey <= event.ends);
  const usedPopularImages = new Set();
  const popularImages = new Map(cards.map((card) => {
    const image = thumb(IMG[CARD_IMG[card.slug] || card.img]);
    if (!image || usedPopularImages.has(image)) return [card.slug, null];
    usedPopularImages.add(image);
    return [card.slug, image];
  }));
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
                  const categoryImage = c.img && IMG[c.img] ? thumb(IMG[c.img]) : null;
                  const noImg = !categoryImage;
                  return (
                    <Link
                      key={`${copy}-${c.id}`}
                      className={'tile' + (noImg ? ' noimg' : '')}
                      href={c.href}
                      tabIndex={copy === 1 ? -1 : undefined}
                    >
                      <div className="im" style={categoryImage ? { backgroundImage: `url(${categoryImage})` } : undefined}>
                        {noImg ? tp(tx(c.label)) : ''}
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

        {activeEvents.length ? <section className="home-events" aria-labelledby="home-events-title">
          <div className="ph-head"><div><h2 id="home-events-title">{tx({ en: 'Now & upcoming in Gujarat', gu: 'ગુજરાતમાં અત્યારે અને આવનારા કાર્યક્રમો' })}</h2><p>{tx({ en: 'Seasonal events with dates checked against official Gujarat Tourism information.', gu: 'સત્તાવાર ગુજરાત ટૂરિઝમ માહિતી મુજબ ચકાસેલી તારીખો સાથેના ઉત્સવો.' })}</p></div></div>
          <div
            className={'home-events-carousel' + (eventsPaused ? ' is-paused' : '')}
            onMouseEnter={() => setEventsPaused(true)}
            onMouseLeave={() => setEventsPaused(false)}
            onFocusCapture={() => setEventsPaused(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setEventsPaused(false);
            }}
            onTouchStart={() => setEventsPaused(true)}
            onTouchEnd={() => setEventsPaused(false)}
          >
            <div className="home-events-track">
              {[0, 1].map((copy) => (
                <div className="home-events-set" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
                  {activeEvents.map((event) => <article className={'home-event-card ' + event.tone} key={event.id}>
                    <div className="home-event-art" aria-hidden="true"><span>{event.id === 'rann-utsav' ? 'KUTCH' : event.id === 'international-kite-festival' ? 'AHMEDABAD' : 'GUJARAT'}</span></div>
                    <div className="home-event-copy"><span className="home-event-status">{tx({ en: 'NOW / UPCOMING', gu: 'ચાલુ / આવનાર' })}</span><h3>{tx(event.title)}</h3><p className="home-event-place">{tx(event.place)}</p><p className="home-event-date">{tx(event.date)}</p><p className="home-event-note">{tx(event.note)}</p><a className="home-event-source" href={event.url} target="_blank" rel="noreferrer" tabIndex={copy === 1 ? -1 : undefined}>{tx({ en: 'Official details', gu: 'સત્તાવાર માહિતી' })} →</a></div>
                  </article>)}
                </div>
              ))}
            </div>
          </div>
        </section> : null}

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
                  const im = popularImages.get(c.slug);
                  return (
                    <Link key={c.slug} className={'tile' + (im ? '' : ' noimg')} href={destPath(c.slug)} tabIndex={copy === 1 ? -1 : undefined}>
                      <div className="im" style={im ? { backgroundImage: `url(${im})`, ...CARD_STYLE[c.slug] } : undefined}>{im ? '' : tp(tx(c.name))}</div>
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
