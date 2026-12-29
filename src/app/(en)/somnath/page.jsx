import '../city-explorer.css';
import SomnathExplorer from '../../../components/SomnathExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Somnath – Veraval Explorer – Pilgrimage & Coast Itinerary',
  description: 'Somnath – Veraval Explorer: Somnath Mahadev Mandir, Triveni Sangam, Bhalka Tirth, Prabhas Patan Museum, Veraval and Chorwad coastal stops, local food and a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/somnath',
});

export default function Page() {
  return <SomnathExplorer />;
}
