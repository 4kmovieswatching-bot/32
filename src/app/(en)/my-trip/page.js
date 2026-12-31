import { pageMetadata } from '../../../lib/seo';
import { pageDescriptions } from '../../../data/seo-descriptions';
import TripDashboardPage from '../../../components/trip-dashboard';
import '../../../components/trip-dashboard.css';

export const metadata = pageMetadata({ title: 'My Trip – મારી ટ્રિપ', description: pageDescriptions['my-trip'], path: '/my-trip' });

export default function Page() {
  return <TripDashboardPage />;
}
