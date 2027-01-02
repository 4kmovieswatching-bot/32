/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Lets src/app/global-not-found.js serve the 404 page for URLs that match no route (the site has two root layouts).
  experimental: { globalNotFound: true },
  async redirects() {
    return [
      // Veraval is now part of the Somnath – Veraval explorer.
      { source: '/veraval', destination: '/somnath', permanent: true },
      { source: '/gu/veraval', destination: '/gu/somnath', permanent: true },
      { source: '/trip-plans/surat-local', destination: '/surat', permanent: true },
      { source: '/gu/trip-plans/surat-local', destination: '/gu/surat', permanent: true },
      { source: '/trip-plans/surat-saputara', destination: '/trip-planner', permanent: true },
      { source: '/gu/trip-plans/surat-saputara', destination: '/gu/trip-planner', permanent: true },
      { source: '/trip-plans/surat-dang', destination: '/trip-planner', permanent: true },
      { source: '/gu/trip-plans/surat-dang', destination: '/gu/trip-planner', permanent: true },
      { source: '/trip-plans/surat-tithal', destination: '/trip-planner', permanent: true },
      { source: '/gu/trip-plans/surat-tithal', destination: '/gu/trip-planner', permanent: true },
      { source: '/trip-plans/surat-wilson-hills', destination: '/trip-planner', permanent: true },
      { source: '/gu/trip-plans/surat-wilson-hills', destination: '/gu/trip-planner', permanent: true },
      // Legacy My Trip URLs now open the single Custom Trip Builder.
      { source: '/my-trip', destination: '/trip-planner/build', permanent: true },
      { source: '/gu/my-trip', destination: '/gu/trip-planner/build', permanent: true },
      // Keep the current Trip Planner as the canonical route.
      { source: '/trip-plans/:slug', destination: '/trip-planner/:slug', permanent: true },
      { source: '/gu/trip-plans/:slug', destination: '/gu/trip-planner/:slug', permanent: true },
      { source: '/trip-plans', destination: '/trip-planner', permanent: true },
      { source: '/gu/trip-plans', destination: '/gu/trip-planner', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          // Report-only first: collect browser CSP violations without blocking legitimate site resources.
          { key: 'Content-Security-Policy-Report-Only', value: "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self' mailto: https:; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https://api.open-meteo.com; media-src 'self' data: blob:; frame-src https:; worker-src 'self' blob:; manifest-src 'self'" },
        ],
      },
    ];
  },
};

export default nextConfig;
