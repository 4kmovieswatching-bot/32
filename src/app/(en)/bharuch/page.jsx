import '../city-explorer.css';
import BharuchExplorer from '../../../components/BharuchExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Bharuch Explorer – Narmada Riverfront, Old City Heritage & Kabirvad Itinerary',
  description: 'Bharuch Explorer: Bharuch Fort, Jama Masjid, Victoria Clock Tower, Dashashwamedh Ghat, BAPS Swaminarayan Mandir, Neelkantheshwar Mahadev, Narmada Park, Katopore Bazaar, plus a Shuklatirth and Kabirvad boat excursion and optional district stops, with a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/bharuch',
});

export default function Page() {
  return <BharuchExplorer />;
}
