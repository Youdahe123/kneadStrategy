import SuspenseWrapper from "@/components/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const AccountCreationForm = lazy(
  () => import("@/features/auth/components/AccountForm")
);

export const Route = createFileRoute("/(onboarding)/createAccount")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <AccountCreationForm />
    </SuspenseWrapper>
  );
}
