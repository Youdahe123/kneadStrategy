import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const ShareStrategies = lazy(() => import("@/pages/social/ShareStrategies"));

export const Route = createFileRoute("/dashboard/(social)/share")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper skeletonType="share-strategies">
      <ShareStrategies />
    </SuspenseWrapper>
  );
}
