import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const SignUpForm = lazy(() => import("@/features/auth/components/SignUpForm"));

export const Route = createFileRoute("/(onboarding)/signup")({
  component: RouteComponent,
});

function RouteComponent() {
  return <SignUpForm />;
}
