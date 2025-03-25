import SuspenseWrapper from "@/components/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const PreBuiltStrategies = lazy(
  () => import("@/features/platform/PreBuiltStrategies")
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
