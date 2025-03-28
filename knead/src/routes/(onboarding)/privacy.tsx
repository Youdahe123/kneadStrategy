import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";
import SuspenseWrapper from "@/components/ui/suspense-wrapper";

const PrivacyPolicy = lazy(() => import("@/pages/auth/legal/Privacy"));

export const Route = createFileRoute("/(onboarding)/privacy")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <PrivacyPolicy />
    </SuspenseWrapper>
  );
}
