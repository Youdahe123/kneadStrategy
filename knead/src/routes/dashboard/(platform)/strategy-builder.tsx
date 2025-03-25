import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const StrategyBuilder = lazy(
  () =>
    // Return a function that returns a Promise
    new Promise<{ default: React.ComponentType<any> }>((resolve) => {
      // Delay for 2 seconds (2000ms)
      setTimeout(() => {
        import("@/features/platform/StrategyBuilder").then((module) => {
          resolve(module);
        });
      }, 2000);
    })
);

export const Route = createFileRoute("/dashboard/(platform)/strategy-builder")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <StrategyBuilder />
    </SuspenseWrapper>
  );
}
