import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const AccountSettings = lazy(
  () => import("@/features/account/components/AccountSettings")
);

export const Route = createFileRoute("/dashboard/(account)/account")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper skeletonType="account-settings">
      <AccountSettings />
    </SuspenseWrapper>
  );
}
