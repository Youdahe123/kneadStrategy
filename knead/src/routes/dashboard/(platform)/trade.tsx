import SuspenseWrapper from "@/components/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const Trade = lazy(() => import("@/features/platform/Trade"));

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
