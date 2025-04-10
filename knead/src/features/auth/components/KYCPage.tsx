import { KycForm } from "@/components/kyc/KycForm";
import { KycStatus } from "@/components/kyc/KycStatus";

export function KycPage() {
  return (
    <div className="container mx-auto py-8 space-y-8">
      <KycStatus />
      <KycForm />
    </div>
  );
}
