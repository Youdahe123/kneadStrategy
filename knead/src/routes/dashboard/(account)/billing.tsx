import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const Billing = lazy(() => import("@/features/account/components/Billing"));

export const Route = createFileRoute("/dashboard/(account)/billing")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper skeletonType="billing">
      <Billing />
    </SuspenseWrapper>
  );
}
