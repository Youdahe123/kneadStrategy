import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const SignUpForm = lazy(() => import("@/features/auth/SignUp"));

export const Route = createFileRoute("/(onboarding)/signup")({
  component: RouteComponent,
});

function RouteComponent() {
  return <SignUpForm />;
}
