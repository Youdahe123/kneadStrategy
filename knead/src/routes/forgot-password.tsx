import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const ForgotPassword = lazy(() => import("@/components/auth/ForgotPassword"));

export const Route = createFileRoute("/forgot-password")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <ForgotPassword />
    </SuspenseWrapper>
  );
}
