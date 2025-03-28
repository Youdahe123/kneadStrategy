import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const BacktestingModule = lazy(
  () => import("@/pages/platform/BacktestingModule")
);

export const Route = createFileRoute("/dashboard/(platform)/backtesting")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper skeletonType="backtesting">
      <BacktestingModule />
    </SuspenseWrapper>
  );
}
