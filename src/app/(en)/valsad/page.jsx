import '../city-explorer.css';
import ValsadExplorer from '../../../components/ValsadExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Valsad Explorer – Tithal Beach, Parnera Hill & Wilson Hill Itinerary',
  description:
    'Valsad Explorer for Gujarat Travel Assistant: Day 1 Valsad City & Coast (Tithal Beach & Swaminarayan Temple, Tadkeshwar Mahadev Temple, Halar / Stadium Market), Day 2 Parnera Hill (Fort Ruins & Temples), Day 3 Wilson Hill (Dharampur excursion), and optional Udvada & Daman day trips. English and Gujarati.',
  path: '/valsad',
});

export default function Page() {
  return <ValsadExplorer />;
}
