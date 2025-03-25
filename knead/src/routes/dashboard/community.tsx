import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const CommunitySection = lazy(
  () => import("@/components/social/CommunitySection")
);

export const Route = createFileRoute("/dashboard/community")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <CommunitySection />
    </SuspenseWrapper>
  );
}
