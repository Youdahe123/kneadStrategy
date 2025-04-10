import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { KycStatus as KycStatusType } from "@/types/kyc";
import { KycPending } from "./KycPending";
import { KycForm } from "./KycForm";

interface Props {
  children: React.ReactNode;
}

export function KycGuard({ children }: Props) {
  const [kycStatus, setKycStatus] = useState<KycStatusType | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkKycStatus = async () => {
      try {
        const response = await fetch(
          "http://localhost:3001/account/kycStatus",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch KYC status");
        }

        const data = await response.json();
        setKycStatus(data.kyc_status);
      } catch (error) {
        console.error("Failed to fetch KYC status:", error);
        navigate({ to: "/login" });
      } finally {
        setLoading(false);
      }
    };

    checkKycStatus();
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!kycStatus) {
    return <KycForm />;
  }

  if (kycStatus === "pending") {
    return <KycPending />;
  }

  if (kycStatus === "rejected") {
    return <KycForm />;
  }

  return <>{children}</>;
}
