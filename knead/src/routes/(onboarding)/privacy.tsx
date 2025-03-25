import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";
import SuspenseWrapper from "@/components/suspense-wrapper";

const PrivacyPolicy = lazy(() => import("@/components/legal/privacy"));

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
