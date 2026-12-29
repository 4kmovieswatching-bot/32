import '../city-explorer.css';
import GodhraExplorer from '../../../components/GodhraExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Godhra Explorer – City Temples, Nearby Nature & Champaner–Pavagadh Itinerary',
  description: 'Godhra Explorer: Ram Sagar Lake, Trimandir, BAPS and SMVS Swaminarayan temples, Lal Bagh, Kanelav picnic point, Tuwa Garam Pani Kund, Panam Dam view point, a Champaner–Pavagadh (UNESCO) and Kalika Mata Temple excursion, and optional Kadana Dam and Ratanmahal Sloth Bear Sanctuary, with a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/godhra',
});

export default function Page() {
  return <GodhraExplorer />;
}
