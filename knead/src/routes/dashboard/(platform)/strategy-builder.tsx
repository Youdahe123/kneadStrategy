import SuspenseWrapper from "@/components/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const StrategyBuilder = lazy(
  () => import("@/features/platform/StrategyBuilder")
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
