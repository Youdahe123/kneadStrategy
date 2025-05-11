import { createFileRoute } from "@tanstack/react-router";
import KycForm from "@/features/auth/components/kyc/KycForm";
import { ProtectedRoute } from "@/features/auth/components/ProtectedRoute";

export const Route = createFileRoute("/(onboarding)/kyc")({
  component: KycOnboarding,
});

function KycOnboarding() {
  return (
    <ProtectedRoute>
      <div className="container mx-auto py-8 space-y-8">
        <KycForm />
      </div>
    </ProtectedRoute>
  );
}
