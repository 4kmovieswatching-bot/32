import { TripPlannerPage } from '../../../components/trip-planner';
import '../../../components/trip-planner.css';

export const metadata = {
  title: 'Trip Planner – Explore Gujarat Your Way',
  description: 'Discover ready-made Gujarat trips, curated regional routes and build a journey around the places you love.',
  robots: { index: true, follow: true },
};

export default function Page() {
  return <TripPlannerPage />;
}
