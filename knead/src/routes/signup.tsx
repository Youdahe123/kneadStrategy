import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const SignUpForm = lazy(() => import("@/components/auth/SignUp"));

export const Route = createFileRoute("/signup")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SuspenseWrapper>
      <SignUpForm />
    </SuspenseWrapper>
  );
}
