'use client';

// Budget calculator page: travel (by transport mode), stay, food and tickets. Only numbers the visitor types are used.
import { useState } from 'react';
import { Car, BedDouble, Utensils, Printer, MessageCircle, Copy } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { useTrip } from '../lib/trip';
import { calcTrip } from '../lib/budget';
import { inr } from '../lib/format';
import { Banner } from './ui';

const EMPTY = { travellers: '', days: '', mode: 'car', fuelType: 'petrol', km: '', mileage: '', fuelPrice: '', toll: '', fare: '', taxi: '', local: '', nights: '', rooms: '', hotel: '', food: '', tickets: '', buffer: false };
// Illustrative numbers only (from the business report's calculator example), not real prices.
const EXAMPLE = { ...EMPTY, travellers: '4', days: '2', km: '300', mileage: '15', fuelPrice: '100', nights: '1', rooms: '1', hotel: '3000', food: '250', tickets: '1000' };
const COLORS = { travel: '#3b6fd4', local: '#8aa4d8', stay: '#f28c1b', food: '#e0b35c', tickets: '#2f9e8f', buffer: '#a85800' };
const whole = (x) => String(x).replace(/\D/g, '').slice(0, 4);

function Stepper({ label, value, onChange }) {
  const num = Number(value) || 0;
  const id = 'bl-' + label.en.replace(/\W+/g, '-'); // ids with spaces break aria-labelledby
  return (
    <div className="bc-field">
      <span className="bc-lbl" id={id}>{label.txt}</span>
      <div className="bc-step" role="group" aria-labelledby={id}>
        <button type="button" aria-label={'− ' + label.txt} disabled={num <= 0} onClick={() => onChange(String(Math.max(0, num - 1)))}>−</button>
        <input type="text" inputMode="numeric" pattern="[0-9]*" placeholder="0" value={value} aria-labelledby={id} onChange={(e) => onChange(whole(e.target.value))} />
        <button type="button" aria-label={'+ ' + label.txt} onClick={() => onChange(String(Math.min(9999, num + 1)))}>+</button>
      </div>
    </div>
  );
}

function Money({ label, value, onChange, unit, suffix }) {
  return (
    <label className="bc-field">
      <span className="bc-lbl">{label}</span>
      <span className={'bc-in' + (suffix ? ' sfx' : '')}>
        {!suffix ? <i aria-hidden="true">{unit}</i> : null}
        <input type="number" min="0" step="any" inputMode="decimal" placeholder="0" value={value} onChange={(e) => onChange(e.target.value)} />
        {suffix ? <i aria-hidden="true">{unit}</i> : null}
      </span>
    </label>
  );
}

export function BudgetPage() {
  const { t, tx } = useLang();
  const { info } = useTrip();
  const [v, setV] = useState(EMPTY);
  const [dismissed, setDismissed] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState('');
  const [shareStatus, setShareStatus] = useState('');
  // Travellers chosen in the home search box are used as a starting value until the visitor edits or resets the form.
  const shown = !dismissed && v.travellers === '' && info.trav ? { ...v, travellers: String(info.trav) } : v;
  const set = (k) => (val) => { setDismissed(true); setV({ ...shown, [k]: val }); };
  const num = (k) => Number(shown[k]) || 0;
  const r = calcTrip(Object.fromEntries(Object.entries(shown).map(([k, x]) => [k, typeof x === 'boolean' || ['mode', 'fuelType'].includes(k) ? x : Number(x) || 0])));
  const cng = shown.fuelType === 'cng';

  const rows = [
    ['travel', tx({ gu: 'મુસાફરી', en: 'Travel' }), r.fuel + r.toll + r.fare + r.taxi],
    ['local', tx({ gu: 'સ્થાનિક મુસાફરી', en: 'Local transport' }), r.local],
    ['stay', tx({ gu: 'રહેવાનું', en: 'Stay' }), r.stay],
    ['food', tx({ gu: 'ભોજન', en: 'Food' }), r.food],
    ['tickets', tx({ gu: 'ટિકિટ અને અન્ય ખર્ચ', en: 'Tickets & other' }), r.tickets],
  ];
  if (shown.buffer) rows.push(['buffer', tx({ gu: '10% ઇમરજન્સી બફર', en: '10% emergency buffer' }), r.buffer]);

  // Short messages when a missing number makes a cost ₹0.
  const hints = [];
  if (shown.mode === 'car' && num('km') > 0 && num('fuelPrice') > 0 && num('mileage') <= 0) hints.push(tx({ gu: 'ઇંધણ ખર્ચ ગણવા માઇલેજ ભરો.', en: 'Enter the mileage to get the fuel cost.' }));
  if (shown.mode === 'car' && num('km') > 0 && num('mileage') > 0 && num('fuelPrice') <= 0) hints.push(tx({ gu: 'ઇંધણ ખર્ચ ગણવા ઇંધણનો ભાવ ભરો.', en: 'Enter the fuel price to get the fuel cost.' }));
  if (shown.mode === 'bus' && num('fare') > 0 && num('travellers') <= 0) hints.push(tx({ gu: 'ભાડું ગણવા મુસાફરોની સંખ્યા ભરો.', en: 'Enter the number of travellers to get the fare.' }));
  if (num('food') > 0 && (num('travellers') <= 0 || num('days') <= 0)) hints.push(tx({ gu: 'ભોજન ખર્ચ ગણવા મુસાફરો અને દિવસ ભરો.', en: 'Enter travellers and total days to get the food cost.' }));
  if (num('hotel') > 0 && (num('nights') <= 0 || num('rooms') <= 0)) hints.push(tx({ gu: 'રહેવાનો ખર્ચ ગણવા રાત્રિ અને રૂમ ભરો.', en: 'Enter nights and rooms to get the stay cost.' }));
  if (r.total > 0 && num('travellers') <= 0) hints.push(tx({ gu: 'વ્યક્તિ દીઠ રકમ જોવા મુસાફરોની સંખ્યા ભરો.', en: 'Enter the number of travellers to see the per-person amount.' }));

  const shareText = () => {
    const lines = [tx({ gu: 'મારા પ્રવાસનો અંદાજિત ખર્ચ', en: 'My trip budget estimate' })];
    rows.forEach(([, label, val]) => { if (val > 0) lines.push(label + ': ' + inr(val)); });
    lines.push(t('totalCost') + ': ' + inr(r.total));
    if (r.per > 0) lines.push(t('perPerson') + ': ' + inr(r.per));
    lines.push(t('calcDisclaimer'));
    return lines.join('\n');
  };
  const copyShare = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText());
      } else {
        const field = document.createElement('textarea');
        field.value = shareText();
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('Clipboard unavailable');
      }
      setShareStatus('copied');
    } catch {
      setShareStatus('failed');
    }
  };
  const share = () => {
    const popup = window.open('https://wa.me/?text=' + encodeURIComponent(shareText()), '_blank');
    if (popup) {
      popup.opener = null;
      setShareStatus('opened');
    } else {
      copyShare();
    }
  };
  const modes = [['car', tx({ gu: 'કાર / બાઇક', en: 'Car / Bike' })], ['bus', tx({ gu: 'બસ / ટ્રેન', en: 'Bus / Train' })], ['taxi', tx({ gu: 'ટેક્સી / કેબ', en: 'Taxi / Cab' })]];
  const fuels = [['petrol', tx({ gu: 'પેટ્રોલ', en: 'Petrol' })], ['diesel', tx({ gu: 'ડીઝલ', en: 'Diesel' })], ['cng', 'CNG']];
  const barTotal = rows.reduce((a, [, , x]) => a + x, 0);

  return (
    <>
      <Banner title={t('calcTitle')} subtitle={t('calcSub')} />
      <div className="wrap pg-budget bc" style={{ padding: '30px 16px' }}>
        <div className="bc-grid">
          <form className="bc-form" onSubmit={(e) => e.preventDefault()}>
            <div className="card bc-top">
              <Stepper label={{ en: 'trav', txt: tx({ gu: 'મુસાફરોની સંખ્યા', en: 'Number of travellers' }) }} value={shown.travellers} onChange={set('travellers')} />
              <Stepper label={{ en: 'days', txt: tx({ gu: 'કુલ દિવસ', en: 'Total days' }) }} value={shown.days} onChange={set('days')} />
            </div>

            <section className="card bc-card" aria-labelledby="bc-h-travel">
              <h2 id="bc-h-travel"><Car aria-hidden="true" size={22} /> {tx({ gu: 'મુસાફરી', en: 'Travel' })}</h2>
              <div className="bc-field">
                <span className="bc-lbl" id="bl-mode">{tx({ gu: 'મુસાફરીનું માધ્યમ', en: 'Transport mode' })}</span>
                <div className="bc-seg" role="radiogroup" aria-labelledby="bl-mode">
                  {modes.map(([id, label]) => (
                    <button key={id} type="button" role="radio" aria-checked={shown.mode === id} className={shown.mode === id ? 'on' : ''} onClick={() => set('mode')(id)}>{label}</button>
                  ))}
                </div>
              </div>
              {shown.mode === 'car' ? (
                <>
                  <div className="bc-field">
                    <span className="bc-lbl" id="bl-fuel">{tx({ gu: 'ઇંધણનો પ્રકાર', en: 'Fuel type' })}</span>
                    <div className="bc-seg" role="radiogroup" aria-labelledby="bl-fuel">
                      {fuels.map(([id, label]) => (
                        <button key={id} type="button" role="radio" aria-checked={shown.fuelType === id} className={shown.fuelType === id ? 'on' : ''} onClick={() => set('fuelType')(id)}>{label}</button>
                      ))}
                    </div>
                  </div>
                  <div className="bc-two">
                    <Money label={tx({ gu: 'કુલ અંતર (જવા-આવવા)', en: 'Total distance (both ways)' })} unit="km" suffix value={shown.km} onChange={set('km')} />
                    <Money label={tx({ gu: 'માઇલેજ', en: 'Mileage' })} unit={cng ? 'km/kg' : 'km/l'} suffix value={shown.mileage} onChange={set('mileage')} />
                    <Money label={cng ? tx({ gu: 'ઇંધણનો ભાવ (₹/કિલો)', en: 'Fuel price (₹/kg)' }) : tx({ gu: 'ઇંધણનો ભાવ (₹/લિટર)', en: 'Fuel price (₹/litre)' })} unit="₹" value={shown.fuelPrice} onChange={set('fuelPrice')} />
                    <Money label={tx({ gu: 'ટોલ અને પાર્કિંગ', en: 'Toll and parking' })} unit="₹" value={shown.toll} onChange={set('toll')} />
                  </div>
                </>
              ) : null}
              {shown.mode === 'bus' ? <Money label={tx({ gu: 'જવા-આવવાનું ભાડું (વ્યક્તિ દીઠ)', en: 'Round-trip fare per person' })} unit="₹" value={shown.fare} onChange={set('fare')} /> : null}
              {shown.mode === 'taxi' ? <Money label={tx({ gu: 'આખા પ્રવાસનું કુલ ભાડું', en: 'Total fare for the trip' })} unit="₹" value={shown.taxi} onChange={set('taxi')} /> : null}
              <Money label={tx({ gu: 'સ્થાનિક મુસાફરી (ઓટો / જીપ) કુલ', en: 'Local transport (auto / jeep), total' })} unit="₹" value={shown.local} onChange={set('local')} />
            </section>

            <section className="card bc-card" aria-labelledby="bc-h-stay">
              <h2 id="bc-h-stay"><BedDouble aria-hidden="true" size={22} /> {tx({ gu: 'રહેવાનું', en: 'Stay' })}</h2>
              <div className="bc-two">
                <Stepper label={{ en: 'nights', txt: tx({ gu: 'રાત્રિની સંખ્યા', en: 'Number of nights' }) }} value={shown.nights} onChange={set('nights')} />
                <Stepper label={{ en: 'rooms', txt: tx({ gu: 'રૂમની સંખ્યા', en: 'Number of rooms' }) }} value={shown.rooms} onChange={set('rooms')} />
              </div>
              <Money label={tx({ gu: 'રૂમ દીઠ, રાત દીઠ ભાવ', en: 'Price per room per night' })} unit="₹" value={shown.hotel} onChange={set('hotel')} />
            </section>

            <section className="card bc-card" aria-labelledby="bc-h-food">
              <h2 id="bc-h-food"><Utensils aria-hidden="true" size={22} /> {tx({ gu: 'ભોજન અને ટિકિટ', en: 'Food & tickets' })}</h2>
              <div className="bc-two">
                <Money label={tx({ gu: 'ભોજન (વ્યક્તિ દીઠ, દિવસ દીઠ)', en: 'Food per person per day' })} unit="₹" value={shown.food} onChange={set('food')} />
                <Money label={tx({ gu: 'ટિકિટ અને અન્ય ખર્ચ (બધા મુસાફરોના કુલ)', en: 'Tickets and other costs (total for all travellers)' })} unit="₹" value={shown.tickets} onChange={set('tickets')} />
              </div>
            </section>

            <div className="bc-actions">
              <button type="button" className="btn alt" onClick={() => { setDismissed(true); setV(EXAMPLE); }}>{t('fillExample')}</button>
              <button type="button" className="btn alt" onClick={() => { setDismissed(true); setV(EMPTY); }}>{t('resetBtn')}</button>
            </div>
          </form>

          <aside className="bc-res" aria-live="polite" aria-labelledby="bc-h-res">
            <h2 id="bc-h-res">{t('resultsHeading')}</h2>
            <p className="bc-lab">{t('totalCost')}</p>
            <p className="bc-total">{inr(r.total)}</p>
            <p className="bc-per">{t('perPerson')}: <b>{inr(r.per)}</b></p>
            <div className="bc-bar" role="img" aria-label={t('resultsHeading')}>
              {barTotal > 0 ? rows.filter(([, , x]) => x > 0).map(([id, label, x]) => <span key={id} title={label} style={{ width: (x / barTotal) * 100 + '%', background: COLORS[id] }} />) : null}
            </div>
            <ul className="bc-list">
              {rows.map(([id, label, x]) => (
                <li key={id}><span><i style={{ background: COLORS[id] }} aria-hidden="true" />{label}</span><b>{inr(x)}</b></li>
              ))}
            </ul>
            <label className="bc-sw">
              <input type="checkbox" role="switch" checked={!!shown.buffer} onChange={(e) => set('buffer')(e.target.checked)} />
              <span>{tx({ gu: '10% ઇમરજન્સી બફર ઉમેરો', en: 'Add 10% emergency buffer' })}</span>
            </label>
            {hints.length ? <ul className="bc-hints">{hints.map((h) => <li key={h}>{h}</li>)}</ul> : null}
            <div className="bc-btns">
              <button type="button" className="btn bc-wa" onClick={share}><MessageCircle size={18} aria-hidden="true" /> {tx({ gu: 'WhatsApp પર શેર કરો', en: 'Share on WhatsApp' })}</button>
              <button type="button" className="btn alt" onClick={() => window.print()}><Printer size={18} aria-hidden="true" /> {tx({ gu: 'PDF તરીકે સાચવો', en: 'Save as PDF' })}</button>
              <button type="button" className="btn alt" onClick={copyShare}><Copy size={18} aria-hidden="true" /> {tx({ gu: 'ખર્ચની વિગતો કૉપી કરો', en: 'Copy budget summary' })}</button>
            </div>
            {shareStatus ? <p className="bc-note" role="status" aria-live="polite">{shareStatus==='copied' ? tx({gu:'ખર્ચની વિગતો કૉપી થઈ.',en:'Budget summary copied.'}) : shareStatus==='opened' ? tx({gu:'WhatsApp ખોલવામાં આવ્યું.',en:'WhatsApp opened.'}) : tx({gu:'કૉપી થઈ શક્યું નથી. ફરી પ્રયાસ કરો.',en:'Could not copy. Please try again.'})}</p> : null}
            <p className="bc-note">{t('calcDisclaimer')}</p>
          </aside>
        </div>
      </div>
      <div className="bc-fixed" aria-hidden="true">
        <span>{t('totalCost')}</span>
        <b>{inr(r.total)}</b>
      </div>
    </>
  );
}
