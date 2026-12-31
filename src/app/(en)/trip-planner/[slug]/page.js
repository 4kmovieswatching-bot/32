import { notFound } from 'next/navigation';
import { TripPlannerDetailPage } from '../../../../components/trip-planner-detail';
import '../../../../components/trip-planner-detail.css';
import { getTripPlan, tripPlans } from '../../../../data/trip-planner-trips';

export const dynamicParams = false;

export function generateStaticParams() {
  return tripPlans.map((plan) => ({ slug: plan.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const plan = getTripPlan(slug);
  if (!plan) return {};
  return {
    title: `${plan.title.en} – Gujarat Trip Planner`,
    description: plan.summary.en,
    robots: { index: true, follow: true },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!getTripPlan(slug)) notFound();
  return <TripPlannerDetailPage slug={slug} />;
}