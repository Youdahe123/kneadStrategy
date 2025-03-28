import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";
import SuspenseWrapper from "@/components/ui/suspense-wrapper";

const Terms = lazy(() => import("@/pages/auth/legal/Terms"));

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
