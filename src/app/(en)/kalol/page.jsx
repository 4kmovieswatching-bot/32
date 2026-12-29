// src/app/kalol/page.jsx
import '../city-explorer.css';
import KalolExplorer from '../../../components/KalolExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Kalol Explorer – Gujarat Travel Assistant',
  description:
    'Explore Kalol, Adalaj Stepwell, Trimandir, Gandhinagar, Akshardham, Dandi Kutir and Thol Bird Sanctuary with a 3-day Gujarat itinerary, Google Maps routes, food guide and trip budget.',
  path: '/kalol',
});

export default function Page() {
  return <KalolExplorer />;
}
