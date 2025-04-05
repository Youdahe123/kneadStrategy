import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { ReactFlowProvider } from "@xyflow/react";
import { lazy } from "react";

const BlockTrading = lazy(
  () => import("@/features/block-trading/components/BlockTrading")
);

export const Route = createFileRoute("/dashboard/(platform)/block-trading")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper skeletonType="prebuilt-strategies">
      <ReactFlowProvider>
        <BlockTrading />
      </ReactFlowProvider>
    </SuspenseWrapper>
  );
}
