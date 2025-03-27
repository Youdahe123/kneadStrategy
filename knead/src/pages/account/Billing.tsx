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

export default function Billing() {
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
                You are currently on the Pro plan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-6">
                <div className="rounded-md bg-accent/50 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="font-medium">Pro Plan</span>
                    </div>
                    <span className="font-medium">$49/month</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Your next billing date is April 15, 2025
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-md border border-border p-4">
                    <h3 className="mb-2 font-medium">Advanced Strategies</h3>
                    <p className="text-sm text-muted-foreground">
                      Create and backtest advanced trading strategies
                    </p>
                  </div>
                  <div className="rounded-md border border-border p-4">
                    <h3 className="mb-2 font-medium">Unlimited Backtesting</h3>
                    <p className="text-sm text-muted-foreground">
                      Run unlimited backtests with detailed performance metrics
                    </p>
                  </div>
                  <div className="rounded-md border border-border p-4">
                    <h3 className="mb-2 font-medium">Priority Support</h3>
                    <p className="text-sm text-muted-foreground">
                      Get priority access to our support team
                    </p>
                  </div>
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
    </div>
  );
}
