import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";
import SuspenseWrapper from "@/components/suspense-wrapper";

const Terms = lazy(() => import("@/components/legal/terms"));

export const Route = createFileRoute("/(onboarding)/terms")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <Terms />
    </SuspenseWrapper>
  );
}
