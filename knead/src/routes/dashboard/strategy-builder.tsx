import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const StrategyBuilder = lazy(
  () => import("@/components/platform/StrategyBuilder")
);

export const Route = createFileRoute("/dashboard/strategy-builder")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <StrategyBuilder />
    </SuspenseWrapper>
  );
}
