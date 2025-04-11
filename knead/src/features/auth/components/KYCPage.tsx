import { KycForm } from "@/features/auth/components/kyc/KycForm";
import { KycStatus } from "@/features/auth/components/kyc/KycStatus";

export function KycPage() {
  return (
    <div className="container mx-auto py-8 space-y-8">
      <KycStatus />
      <KycForm />
    </div>
  );
}
