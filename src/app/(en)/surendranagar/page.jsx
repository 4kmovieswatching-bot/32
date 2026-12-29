import '../city-explorer.css';
import SurendranagarExplorer from '../../../components/SurendranagarExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Surendranagar Explorer – Wadhwan Heritage, Chotila & District Itinerary',
  description: 'Surendranagar Explorer: Wadhwan heritage (Hawa Mahal, Raj Mahal, Madha Vav, Gangavo Kund), city temples (Jadeshwar, Swaminarayan, Dudhrej Vadwala Dham, Trimandir), and separate Chotila, Tarnetar and Little Rann Wild Ass Sanctuary trips, with a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/surendranagar',
});

export default function Page() {
  return <SurendranagarExplorer />;
}
