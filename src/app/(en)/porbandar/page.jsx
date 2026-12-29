import '../city-explorer.css';
import PorbandarExplorer from '../../../components/PorbandarExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Porbandar Explorer – Kirti Mandir, Sudamapuri & Coastal Itinerary',
  description:
    'Porbandar Explorer for Gujarat Travel Assistant: Kirti Mandir, Sudama Mandir, Huzoor Palace (exterior note), Bharat Mandir, Porbandar Bird Sanctuary, Chowpatty Beach, and separate excursions (Madhavpur Ghed, Bileshwar Mahadev, Barda Hills, Ghumli with Vikai Vav & Jetha Vav, Shri Hari Mandir, Lighthouse, Jambuvan Cave). English and Gujarati.',
  path: '/porbandar',
});

export default function Page() {
  return <PorbandarExplorer />;
}
