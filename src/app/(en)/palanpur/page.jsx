import '../city-explorer.css';
import PalanpurExplorer from '../../../components/PalanpurExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Palanpur Explorer – Heritage, Jessore Sanctuary & Ambaji Circuit Itinerary',
  description: 'Palanpur Explorer: Mithi Vav, Kirti Stambh, Mira Gate, Pataleshwar Mahadev, Pallaviya Parshwanath Jain Derasar, Shashivan Garden, Balaram Palace Resort, Jessore Sloth Bear Sanctuary, an Ambaji and Gabbar Hill excursion, and optional Palanpur Museum and Dantiwada Dam, with a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/palanpur',
});

export default function Page() {
  return <PalanpurExplorer />;
}
