import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const AccountSettings = lazy(
  () => import("@/components/account/AccountSettings")
);

export const Route = createFileRoute("/dashboard/account")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <AccountSettings />
    </SuspenseWrapper>
  );
}
