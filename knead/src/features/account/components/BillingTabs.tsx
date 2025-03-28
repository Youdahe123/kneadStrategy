import { CreditCard, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface BillingTabsProps {
  plan: string;
  price: string;
  nextBillingDate: string;
  features: string[];
}

export default function BillingTabs({
  plan,
  price,
  nextBillingDate,
  features,
}: BillingTabsProps) {
  return (
    <Tabs defaultValue="subscription">
      <TabsList className="mb-4">
        <TabsTrigger value="subscription">Subscription</TabsTrigger>
        <TabsTrigger value="invoices">Invoices</TabsTrigger>
        <TabsTrigger value="payment-methods">Payment Methods</TabsTrigger>
      </TabsList>

      <TabsContent value="subscription">
        <Card className="bg-card text-card-foreground">
          <CardHeader>
            <CardTitle>Current Plan</CardTitle>
            <CardDescription>
              You are currently on the {plan} plan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-6">
              <div className="rounded-md bg-accent/50 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="font-medium">{plan} Plan</span>
                  </div>
                  <span className="font-medium">{price}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Your next billing date is {nextBillingDate}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="rounded-md border border-border p-4"
                  >
                    <h3 className="mb-2 font-medium">{feature}</h3>
                    <p className="text-sm text-muted-foreground">
                      {getFeatureDescription(feature)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex gap-2">
            <Button variant="outline">Cancel Subscription</Button>
            <Button>Upgrade Plan</Button>
          </CardFooter>
        </Card>
      </TabsContent>

      <TabsContent value="invoices">
        <div className="flex h-[300px] items-center justify-center border border-dashed border-border rounded-md">
          <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
            <CreditCard className="h-8 w-8" />
            <h3 className="text-lg font-medium">Invoices</h3>
            <p className="text-sm">Your invoice history will appear here</p>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="payment-methods">
        <div className="flex h-[300px] items-center justify-center border border-dashed border-border rounded-md">
          <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
            <CreditCard className="h-8 w-8" />
            <h3 className="text-lg font-medium">Payment Methods</h3>
            <p className="text-sm">Your payment methods will appear here</p>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}

// Helper function to generate feature descriptions
function getFeatureDescription(feature: string): string {
  switch (feature) {
    case "Advanced Strategies":
      return "Create and backtest advanced trading strategies";
    case "Unlimited Backtesting":
      return "Run unlimited backtests with detailed performance metrics";
    case "Priority Support":
      return "Get priority access to our support team";
    default:
      return "Access premium feature";
  }
}
