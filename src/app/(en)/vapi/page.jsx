import '../city-explorer.css';
import VapiExplorer from '../../../components/VapiExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Vapi Explorer – Transit Hub, Daman Coast & South Gujarat Itinerary',
  description:
    'Vapi Explorer for Gujarat Travel Assistant: Day 1 Vapi Transit & Market (Char Rasta transit hub, Gunjan–Chala Market, GIDC industrial note), Day 2 Daman Heritage & Coast (Devka Beach, Moti Daman Fort, Nani Daman Fort, Church of Bom Jesus, Jampore Beach), Day 3 separate Udvada & Tithal excursions, and optional Silvassa/Valsad stops (Tribal Cultural Museum, Hirwa Van Garden, Vanganga Lake Garden, Nakshatra Garden, Dudhni Lake, Wilson Hill, Parnera Hill). English and Gujarati.',
  path: '/vapi',
});

export default function Page() {
  return <VapiExplorer />;
}
