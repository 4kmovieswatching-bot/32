import '../city-explorer.css';
import PatanExplorer from '../../../components/PatanExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Patan Explorer – Rani ki Vav, Patola Heritage & North Gujarat Itinerary',
  description: 'Patan Explorer: Rani ki Vav (UNESCO), Patola Heritage Museum, Sahasralinga Talav, Panchasara Jain Temple, Old Ganj Bazaar, a Modhera Sun Temple excursion and Sidhpur (Rudra Mahalaya, Bindu Sarovar), with a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/patan',
});

export default function Page() {
  return <PatanExplorer />;
}
