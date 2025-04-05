import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const Trade = lazy(() => import("@/features/trading/components/TradePage"));

export const Route = createFileRoute("/dashboard/(platform)/trade")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper skeletonType="trade">
      <Trade />
    </SuspenseWrapper>
  );
}
