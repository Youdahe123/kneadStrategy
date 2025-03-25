import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";
import SuspenseWrapper from "@/components/ui/suspense-wrapper";

const Success = lazy(() => import("@/features/auth/Success"));

export const Route = createFileRoute("/(onboarding)/success")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <Success />
    </SuspenseWrapper>
  );
}
