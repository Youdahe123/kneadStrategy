import SuspenseWrapper from "@/components/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const BlockTrading = lazy(() => import("@/features/platform/BlockTrading"));

export const Route = createFileRoute("/dashboard/(platform)/block-trading")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper skeletonType="prebuilt-strategies">
      <BlockTrading />
    </SuspenseWrapper>
  );
}
