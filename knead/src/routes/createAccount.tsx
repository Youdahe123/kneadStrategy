import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const AccountCreationForm = lazy(() => import("@/components/auth/AccountForm"));

export const Route = createFileRoute("/createAccount")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <AccountCreationForm />
    </SuspenseWrapper>
  );
}
