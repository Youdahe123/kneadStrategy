import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const BacktestingModule = lazy(
  () => import("@/components/platform/BacktestingModule")
);

export const Route = createFileRoute("/dashboard/backtesting")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <BacktestingModule />
    </SuspenseWrapper>
  );
}
