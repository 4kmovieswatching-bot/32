'use client';

import { useEffect, useRef, useState } from 'react';

// Try the preferred image, then the existing data image, then the supplied visual fallback.
// This also catches cached images that failed before React attached the onError handler.
export default function SafeImage({ src, fallbackSrc, alt, className, fallback }) {
  const ref = useRef(null);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const sources = [src, fallbackSrc].filter((value, index, all) => Boolean(value) && all.indexOf(value) === index);
  const currentSrc = sources[sourceIndex] || '';

  useEffect(() => {
    setSourceIndex(0);
    setFailed(false);
  }, [src, fallbackSrc]);

  useEffect(() => {
    const image = ref.current;
    if (!image || !currentSrc || !image.complete || image.naturalWidth !== 0) return;
    if (sourceIndex < sources.length - 1) setSourceIndex((index) => index + 1);
    else setFailed(true);
  }, [currentSrc, sourceIndex, sources.length]);

  const handleError = () => {
    if (sourceIndex < sources.length - 1) setSourceIndex((index) => index + 1);
    else setFailed(true);
  };

  if (failed || !currentSrc) return fallback;
  return <img ref={ref} src={currentSrc} alt={alt} loading="lazy" onError={handleError} className={className} />;
}
