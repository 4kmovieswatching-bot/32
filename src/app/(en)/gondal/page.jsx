// src/app/gondal/page.jsx
import '../city-explorer.css';
import GondalExplorer from '../../../components/GondalExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Gondal Explorer – 3-Day Palaces, Temples & Nature Itinerary',
  description:
    'Explore Gondal: Day 1 Naulakha Palace, Royal Garage, Orchard & Riverside Palaces; Day 2 Akshar Deri, Swaminarayan Mandir, Bhuvaneshwari Peeth & Ramanath Dham; Day 3 Analgadh Fort, Veri Lake, Ashapura Dam & Udyog Bharti. English and Gujarati.',
  path: '/gondal',
});

export default function Page() {
  return <GondalExplorer />;
}
