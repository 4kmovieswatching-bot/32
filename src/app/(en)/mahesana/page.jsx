import '../city-explorer.css';
import MahesanaExplorer from '../../../components/MahesanaExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Mahesana Explorer – Modhera, Taranga, Bahucharaji & North Gujarat Itinerary',
  description: 'Mahesana Explorer: Rajmahal Palace, Simandhar Swami Jain Temple, Thol Bird Sanctuary, Bahucharaji, Modhera Sun Temple, Taranga Hill, Vadnagar and Dharoi Dam, with a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/mahesana',
});

export default function Page() {
  return <MahesanaExplorer />;
}
