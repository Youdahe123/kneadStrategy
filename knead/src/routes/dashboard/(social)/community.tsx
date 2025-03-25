import SuspenseWrapper from "@/components/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const CommunitySection = lazy(
  () => import("@/features/social/CommunitySection")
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
