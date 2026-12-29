// src/app/botad/page.jsx
import '../city-explorer.css';
import BotadExplorer from '../../../components/BotadExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Botad Explorer – Salangpur, Gadhada, Kundaldham & Velavadar Itinerary',
  description:
    'Botad Explorer for Gujarat Travel Assistant: 3-day itinerary covering Shri Kashtabhanjan Dev Hanumanji Mandir (Salangpur), Shri Gopinathji Dev Mandir (Gadhada), Kundaldham – Bhakt Sarovar, and Velavadar Blackbuck National Park (Bhavnagar district). English and Gujarati.',
  path: '/botad',
});

export default function Page() {
  return <BotadExplorer />;
}
