'use client';

import { useLang } from '../lib/i18n';

/**
 * Shared Google Maps embed for destination detail pages.
 * Uses the destination's existing mapsQuery; no API key or paid API is required.
 */
export function DestinationMap({ query, name }) {
  const { lang, tx } = useLang();
  if (typeof query !== 'string' || !query.trim() || !name) return null;

  const title = tx({
    en: `${name.en} on the map`,
    gu: `${name.gu} નો નકશો`,
  });
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&hl=${lang}&output=embed`;

  return (
    <section className="destination-map" aria-label={title}>
      <h2>📍 {title}</h2>
      <iframe
        title={title}
        src={src}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </section>
  );
}
