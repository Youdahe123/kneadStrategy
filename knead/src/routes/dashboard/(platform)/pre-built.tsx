import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const PreBuiltStrategies = lazy(
  () => import("@/features/prebuilt-strategies/components/PreBuiltStrategies")
);

export const Route = createFileRoute("/dashboard/(platform)/pre-built")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper skeletonType="prebuilt-strategies">
      <PreBuiltStrategies />
    </SuspenseWrapper>
  );
}
