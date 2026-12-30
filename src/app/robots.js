import { SITE_URL } from '../lib/seo';

// Public crawl policy and canonical sitemap location.
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
