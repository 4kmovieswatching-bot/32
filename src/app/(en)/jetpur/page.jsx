// src/app/jetpur/page.jsx
import '../city-explorer.css';
import JetpurExplorer from '../../../components/JetpurExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Jetpur Explorer – Gujarat Travel Assistant',
  description:
    'Explore Jetpur city temples and textile heritage, nearby Bhadar Dam, and extended excursions (Khambhalida, Khodaldham, Virpur) with bilingual EN/GU support.',
  path: '/jetpur',
});

export default function Page() {
  return <JetpurExplorer />;
}
