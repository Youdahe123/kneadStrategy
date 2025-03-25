import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const Billing = lazy(() => import("@/components/account/Billing"));

export const Route = createFileRoute("/dashboard/billing")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <Billing />
    </SuspenseWrapper>
  );
}
