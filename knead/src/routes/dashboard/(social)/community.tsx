import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const CommunitySection = lazy(
  () => import("@/features/social/components/CommunitySection")
);

export const Route = createFileRoute("/dashboard/(social)/community")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper skeletonType="community">
      <CommunitySection />
    </SuspenseWrapper>
  );
}
