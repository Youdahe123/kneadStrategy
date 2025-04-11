// import { useEffect, useState } from "react";
// import { useNavigate } from "@tanstack/react-router";
// import { KycStatus } from "./KycStatus";
// import { KycPending } from "./KycPending";

interface Props {
  children: React.ReactNode;
}

export function KycGuard({ children }: Props) {
  // const [kycStatus, setKycStatus] = useState<string>("loading");
  // const [error, setError] = useState<string | null>(null);
  // const navigate = useNavigate();

  // useEffect(() => {
  //   const checkKycStatus = async () => {
  //     try {
  //       const response = await fetch("http://localhost:3001/kyc/status", {
  //         headers: {
  //           Authorization: `Bearer ${localStorage.getItem("token")}`,
  //         },
  //       });

  //       if (!response.ok) {
  //         throw new Error("Failed to fetch KYC status");
  //       }

  //       const data = await response.json();
  //       setKycStatus(data.status);

  //       // If KYC is not verified, redirect to KYC page
  //       if (data.status !== "pass") {
  //         navigate({ to: "/kyc" });
  //       }
  //     } catch (err) {
  //       console.error(err);
  //       setError("Failed to verify KYC status. Please try again later.");
  //     }
  //   };

  //   checkKycStatus();
  // }, [navigate]);

  // if (error) {
  //   return (
  //     <div className="container mx-auto py-8">
  //       <div className="text-red-500">{error}</div>
  //     </div>
  //   );
  // }

  // if (kycStatus === "loading") {
  //   return (
  //     <div className="container mx-auto py-8">
  //       <div>Loading KYC status...</div>
  //     </div>
  //   );
  // }

  // if (kycStatus === "pending" || kycStatus === "submitted") {
  //   return <KycPending />;
  // }

  // if (kycStatus === "not_started" || kycStatus === "rejected") {
  //   return <KycStatus />;
  // }

  return <>{children}</>;
}
