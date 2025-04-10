import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CircleCheck, CircleDashed, CircleX } from "lucide-react";
import { KycStatus as KycStatusType } from "@/types/kyc";

interface KycStatusResponse {
  kyc_status: KycStatusType;
  kyc_submitted_at: string;
  kyc_verified_at: string | null;
  kyc_rejection_reason: string | null;
}

export function KycStatus() {
  const [status, setStatus] = useState<KycStatusResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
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
        setStatus(data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch KYC status. Please try again later.");
      }
    };

    fetchStatus();
  }, []);

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (!status) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>KYC Status</CardTitle>
          <CardDescription>Loading your verification status...</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const statusConfig = {
    pending: {
      icon: CircleDashed,
      title: "KYC Verification Pending",
      description:
        "Your KYC verification is being reviewed. This usually takes 1-2 business days.",
      color: "text-yellow-500",
    },
    verified: {
      icon: CircleCheck,
      title: "KYC Verified",
      description:
        "Your identity has been verified. You can now start trading.",
      color: "text-green-500",
    },
    rejected: {
      icon: CircleX,
      title: "KYC Rejected",
      description:
        status.kyc_rejection_reason ||
        "Your KYC verification was rejected. Please submit again with correct information.",
      color: "text-red-500",
    },
  };

  const config = statusConfig[status.kyc_status];
  const StatusIcon = config.icon;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-4">
          <StatusIcon className={`h-8 w-8 ${config.color}`} />
          <div>
            <CardTitle>{config.title}</CardTitle>
            <CardDescription>{config.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>
            Submitted: {new Date(status.kyc_submitted_at).toLocaleDateString()}
          </p>
          {status.kyc_verified_at && (
            <p>
              Verified: {new Date(status.kyc_verified_at).toLocaleDateString()}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
