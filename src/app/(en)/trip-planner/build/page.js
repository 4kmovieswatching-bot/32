import { TripPlannerWorkbench } from '../../../../components/trip-planner-workbench';
import '../../../../components/trip-planner-workbench.css';
import { getTripPlan } from '../../../../data/trip-planner-trips';
import { destinations } from '../../../../data/destinations';

export const metadata = {
  title: 'Build Your Gujarat Trip – Trip Planner',
  description: 'Arrange your Gujarat itinerary, budget, bookings, notes and packing checklist in one place.',
  robots: { index: false, follow: true },
};

export default async function Page({ searchParams }) {
  const params = await searchParams;
  const planSlug = typeof params?.plan === 'string' ? params.plan : '';
  const plan = planSlug ? getTripPlan(planSlug) : null;
  const requested = typeof params?.places === 'string' ? params.places.split(',') : [];
  const valid = new Set(destinations.map((d) => d.slug));
  const initialStops = plan
    ? plan.schedule.flatMap((day, dayIndex) => day.stops.map((stop) => ({ slug: stop.destination, day: dayIndex })))
    : requested.filter((slug) => valid.has(slug)).slice(0, 10).map((slug, index, list) => ({ slug, day: Math.min(Math.max(0, Number(params?.days || 2) - 1), Math.floor(index * Math.max(1, Number(params?.days || 2)) / Math.max(1, list.length))) }));
  const initialDays = Math.max(1, Math.min(14, Number(plan?.days || params?.days || 2)));
  return <TripPlannerWorkbench initialStops={initialStops} initialDays={initialDays} initialTitle={plan?.title || null} initialPlanSlug={plan?.slug || ''} />;
}