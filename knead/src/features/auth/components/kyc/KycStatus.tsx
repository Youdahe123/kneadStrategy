import { useState, useEffect, useRef } from "react";
import { CircleDashed, CircleCheck, CircleX } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useAuthSession } from "@/features/auth";
import { AccountStatusType } from "@/types/account";

interface KycStatusResponse {
  id: string;
  status: AccountStatusType;
  kyc_results: {
    reject: string[];
    accept: string[];
    indeterminate: string[];
    additional_information: string;
    summary: "pass" | "fail";
  };
}

export function KycStatus() {
  const [status, setStatus] = useState<KycStatusResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const {
    getToken,
    fetchAlpacaId,
    verifyOrSetup,
    alpacaId: currentAlpacaId,
  } = useAuthSession();
  const isVerifiedRef = useRef(false);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        // First try to use the current Alpaca ID from state
        if (currentAlpacaId) {
          console.log(
            "[KYC Status] Using existing Alpaca ID:",
            currentAlpacaId
          );
          const token = await getToken();
          await fetchKycStatus(token, currentAlpacaId);
          return;
        }

        // If no current Alpaca ID, verify or setup the session
        if (!isVerifiedRef.current) {
          const isVerified = await verifyOrSetup();
          if (!isVerified) {
            throw new Error("Failed to verify user session");
          }
          isVerifiedRef.current = true;
        }

        const token = await getToken();
        console.log(
          "[KYC Status] Got token:",
          token ? "Token exists" : "No token"
        );

        if (!token) {
          throw new Error("No authentication token available");
        }

        // Fetch the Alpaca ID
        const { success, alpacaId } = await fetchAlpacaId();
        if (!success || !alpacaId) {
          throw new Error("No Alpaca ID found");
        }

        await fetchKycStatus(token, alpacaId);
      } catch (err) {
        console.error("[KYC Status] Error:", err);
        setError(
          err instanceof Error ? err.message : "Failed to fetch KYC status"
        );
      }
    };

    const fetchKycStatus = async (token: string, alpacaId: string) => {
      console.log("[KYC Status] Fetching KYC status for account:", alpacaId);
      const kycResponse = await fetch(
        `http://localhost:3001/account/${alpacaId}/kyc`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("[KYC Status] KYC response status:", kycResponse.status);

      if (!kycResponse.ok) {
        const responseText = await kycResponse.text();
        console.error("[KYC Status] KYC Error response:", responseText);

        let errorMessage;
        try {
          const errorData = JSON.parse(responseText);
          errorMessage = errorData.message || "Failed to fetch KYC status";
        } catch (e) {
          console.error("[KYC Status] Error parsing JSON:", e);
          errorMessage = `Failed to fetch KYC status (${kycResponse.status})`;
        }

        throw new Error(errorMessage);
      }

      const kycData = await kycResponse.json();
      console.log("[KYC Status] KYC data:", kycData);

      setStatus(kycData);
      setError(null);
    };

    fetchStatus();
  }, [getToken, fetchAlpacaId]);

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

  const statusConfig: Record<
    AccountStatusType,
    {
      icon: typeof CircleDashed;
      title: string;
      description: string;
      color: string;
    }
  > = {
    [AccountStatusType.INACTIVE]: {
      icon: CircleDashed,
      title: "Account Inactive",
      description: "Your account is currently inactive.",
      color: "text-gray-500",
    },
    [AccountStatusType.ONBOARDING]: {
      icon: CircleDashed,
      title: "KYC Verification Pending",
      description:
        "Your KYC verification is being reviewed. This usually takes 1-2 business days.",
      color: "text-yellow-500",
    },
    [AccountStatusType.SUBMITTED]: {
      icon: CircleDashed,
      title: "KYC Submitted",
      description:
        "Your KYC information has been submitted and is being reviewed.",
      color: "text-yellow-500",
    },
    [AccountStatusType.SUBMISSION_FAILED]: {
      icon: CircleX,
      title: "Submission Failed",
      description: "There was an error submitting your KYC information.",
      color: "text-red-500",
    },
    [AccountStatusType.ACTION_REQUIRED]: {
      icon: CircleDashed,
      title: "Action Required",
      description:
        "Additional information is needed to complete your KYC verification.",
      color: "text-yellow-500",
    },
    [AccountStatusType.ACCOUNT_UPDATED]: {
      icon: CircleDashed,
      title: "Account Updated",
      description: "Your account information has been updated.",
      color: "text-yellow-500",
    },
    [AccountStatusType.APPROVAL_PENDING]: {
      icon: CircleDashed,
      title: "Approval Pending",
      description: "Your account is pending approval.",
      color: "text-yellow-500",
    },
    [AccountStatusType.APPROVED]: {
      icon: CircleCheck,
      title: "KYC Verified",
      description:
        "Your identity has been verified. You can now start trading.",
      color: "text-green-500",
    },
    [AccountStatusType.REJECTED]: {
      icon: CircleX,
      title: "KYC Rejected",
      description:
        (status.kyc_results?.additional_information) ||
        "Your KYC verification was rejected. Please submit again with correct information.",
      color: "text-red-500",
    },
    [AccountStatusType.ACTIVE]: {
      icon: CircleCheck,
      title: "Account Active",
      description: "Your account is active and ready for trading.",
      color: "text-green-500",
    },
    [AccountStatusType.ACCOUNT_CLOSED]: {
      icon: CircleX,
      title: "Account Closed",
      description: "Your account has been closed.",
      color: "text-red-500",
    },
  };

  const config = statusConfig[status.status];

  const StatusIcon = config.icon;

  return (
    <Card>
      <CardHeader>
        <CardTitle>KYC Status</CardTitle>
        <CardDescription>Your account verification status</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <StatusIcon className={`h-8 w-8 ${config.color}`} />
          <div>
            <h3 className="font-medium">{config.title}</h3>
            <p className="text-sm text-muted-foreground">
              {config.description}
            </p>
          </div>
        </div>

        {status.kyc_results && (
          <div className="mt-4 space-y-2">
            {status.kyc_results.reject.length > 0 && (
              <div className="text-sm text-red-500">
                <p className="font-medium">Rejected Items:</p>
                <ul className="list-disc list-inside">
                  {status.kyc_results.reject.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {status.kyc_results.accept.length > 0 && (
              <div className="text-sm text-green-500">
                <p className="font-medium">Accepted Items:</p>
                <ul className="list-disc list-inside">
                  {status.kyc_results.accept.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {status.kyc_results.indeterminate.length > 0 && (
              <div className="text-sm text-yellow-500">
                <p className="font-medium">Pending Items:</p>
                <ul className="list-disc list-inside">
                  {status.kyc_results.indeterminate.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
