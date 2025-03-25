import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const ShareStrategies = lazy(
  () => import("@/components/social/ShareStrategies")
);

export const Route = createFileRoute("/dashboard/share")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <ShareStrategies />
    </SuspenseWrapper>
  );
}
