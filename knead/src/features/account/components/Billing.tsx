import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { accountService } from "../services/accountService";
import BillingTabs from "./BillingTabs";

export default function Billing() {
  const [billingInfo, setBillingInfo] = useState({
    plan: "Pro",
    price: "$49/month",
    nextBillingDate: "April 15, 2025",
    features: [
      "Advanced Strategies",
      "Unlimited Backtesting",
      "Priority Support",
    ],
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBillingInfo = async () => {
      try {
        const data = await accountService.getBillingInfo();
        setBillingInfo(data);
      } catch (error) {
        console.error("Error fetching billing info:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBillingInfo();
  }, []);

  return (
    <div className="grid gap-6 max-w-7xl w-full bg-background text-foreground p-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold">Billing & Subscription</h2>
          <p className="text-muted-foreground text-xs mt-1">
            Review your subscription plan, payment history, and update your
            billing information. Manage your premium features and subscription
            status.
          </p>
        </div>
        <Button>Manage Payment Methods</Button>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : (
        <BillingTabs
          plan={billingInfo.plan}
          price={billingInfo.price}
          nextBillingDate={billingInfo.nextBillingDate}
          features={billingInfo.features}
        />
      )}
    </div>
  );
}
