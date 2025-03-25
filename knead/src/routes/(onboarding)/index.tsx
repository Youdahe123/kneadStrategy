import { createFileRoute } from '@tanstack/react-router';
import { lazy } from 'react';

const LandingPage = lazy(() => import('@/features/landing/LandingPage'));

export const Route = createFileRoute('/(onboarding)/')({
  component: RouteComponent,
});

function RouteComponent() {
  return <LandingPage />;
}
