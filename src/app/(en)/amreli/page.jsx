// src/app/amreli/page.jsx
import '../city-explorer.css';
import AmreliExplorer from '../../../components/AmreliExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Amreli Explorer – Gujarat Travel Assistant',
  description:
    'Explore Amreli city heritage, Nagnath Mahadev, Raj Mahal, Ambardi Safari, Khodiyar Dam, Bhurkhiya Hanuman, Kalapi Tirth, and coastal notes with a 3-day plan.',
  path: '/amreli',
});

export default function Page() {
  return <AmreliExplorer />;
}
