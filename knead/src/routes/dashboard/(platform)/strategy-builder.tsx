import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const StrategyBuilder = lazy(
  () => import("@/features/strategy-builder/components/StrategyBuilder")
);

export const Route = createFileRoute("/dashboard/(platform)/strategy-builder")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper skeletonType="strategy-builder">
      <StrategyBuilder />
    </SuspenseWrapper>
  );
}
