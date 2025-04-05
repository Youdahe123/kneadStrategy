import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const LoginForm = lazy(() => import("@/features/auth/components/LoginForm"));

export const Route = createFileRoute("/(onboarding)/login")({
  component: RouteComponent,
});

function RouteComponent() {
  return <LoginForm />;
}
