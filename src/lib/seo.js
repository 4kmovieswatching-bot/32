// SEO helpers. NEXT_PUBLIC_SITE_URL can override the verified production origin for other environments.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://32-blond.vercel.app').replace(/\/$/, '');

// Canonical + og:url fields for a path. Gujarati version of a path lives under /gu.
export const guPath = (path) => (path === '/' ? '/gu' : '/gu' + path);

// hreflang pairs for a (English) path; used by every indexable page.
export const languageAlternates = (path) => ({ en: path, gu: guPath(path), 'x-default': path });

export const pageUrls = (path) => ({ alternates: { canonical: path, languages: languageAlternates(path) }, url: path });

// Full page metadata: title/description plus canonical (via metadataBase), OpenGraph and Twitter card.
// The OpenGraph/Twitter description is the same verified description used for the meta description.
export function pageMetadata({ title, description, path, image = '/images/common/og-default.jpg', alt, type = 'website', noindex = false }) {
  const u = pageUrls(path);
  const full = `${title} | Gujarat Travel Assistant`;
  return {
    title,
    description,
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    ...(u.alternates ? { alternates: u.alternates } : {}),
    openGraph: {
      ...(u.url ? { url: u.url } : {}),
      title: full,
      description,
      type,
      siteName: 'Gujarat Travel Assistant',
      locale: 'en_IN',
      images: [{ url: image, alt: alt || title }],
    },
    twitter: { card: 'summary_large_image', title: full, description, images: [image] },
  };
}
