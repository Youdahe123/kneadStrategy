import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const ForgotPassword = lazy(
  () => import("@/features/auth/components/ForgotPassword")
);

export const Route = createFileRoute("/(onboarding)/forgot-password")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <ForgotPassword />
    </SuspenseWrapper>
  );
}
