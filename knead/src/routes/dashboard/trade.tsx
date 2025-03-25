import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const Trade = lazy(() => import("@/components/platform/Trade"));

export const Route = createFileRoute("/dashboard/trade")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <Trade />
    </SuspenseWrapper>
  );
}
