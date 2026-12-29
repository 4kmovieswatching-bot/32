'use client';

import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { mapsSearchUrl } from '../../lib/cityHelpers';
import { useCity } from './CityContext';

function Modal({ title, onClose, closeLabel, children }) {
  const titleId = useId();
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previousFocus = document.activeElement;
    const dialog = dialogRef.current;
    const selector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const getFocusable = () => Array.from(dialog?.querySelectorAll(selector) || []).filter(
      (el) => !el.hasAttribute('hidden') && el.getAttribute('aria-hidden') !== 'true'
    );

    const first = getFocusable()[0];
    (first || dialog)?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab') return;

      const items = getFocusable();
      if (!items.length) {
        e.preventDefault();
        dialog?.focus();
        return;
      }
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === firstItem || document.activeElement === dialog)) {
        e.preventDefault();
        lastItem.focus();
      } else if (!e.shiftKey && (document.activeElement === lastItem || document.activeElement === dialog)) {
        e.preventDefault();
        firstItem.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (previousFocus instanceof HTMLElement && document.contains(previousFocus)) previousFocus.focus();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 print:hidden" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-navy/10 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-5 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-navy/10 pb-3">
          <h3 id={titleId} className="text-lg font-bold text-navy-deep">{title}</h3>
          <button type="button" onClick={onClose} aria-label={closeLabel} className="p-1.5 rounded-lg hover:bg-cream">
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function FoodFinderModal({ lang, t, filter, setFilter, onClose }) {
  const { FOOD_ITEMS, CITY_META } = useCity();
  const gu = lang === 'gu';
  const pill = (active) => `px-3 py-1 rounded-full text-xs font-semibold ${active ? 'bg-navy-deep text-gold' : 'bg-cream border border-navy/10 text-navy-deep'}`;
  return (
    <Modal title={t('foodFinderTitle')} onClose={onClose} closeLabel={t('close')}>
      <div className="flex flex-wrap gap-1.5 my-3">
        <button type="button" onClick={() => setFilter('all')} className={pill(filter === 'all')}>{t('all')}</button>
        {FOOD_ITEMS.map((i) => (
          <button key={i.id} type="button" onClick={() => setFilter(i.id)} className={pill(filter === i.id)}>{gu ? i.nameGu : i.name}</button>
        ))}
      </div>
      <div className="space-y-3 mt-3">
        {FOOD_ITEMS.filter((i) => filter === 'all' || i.id === filter).map((i) => (
          <div key={i.id} className="p-3 rounded-xl bg-cream border border-navy/10 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h4 className="font-bold text-navy-deep text-sm">{i.name} ({i.nameGu})</h4>
              <p className="text-xs text-slate-600 mt-0.5">{gu ? i.descriptionGu : i.description}</p>
            </div>
            <a href={mapsSearchUrl(i.name + ' ' + CITY_META.mapsQuerySuffix)} target="_blank" rel="noopener noreferrer" className="shrink-0 bg-navy-deep hover:bg-navy-light text-white text-xs font-semibold px-3 py-1.5 rounded-lg">
              {t('findOnMaps')}
            </a>
          </div>
        ))}
      </div>
    </Modal>
  );
}
