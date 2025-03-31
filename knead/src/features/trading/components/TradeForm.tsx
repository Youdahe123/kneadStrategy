import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { OrderFormData } from "@/features/trading/types/TradeTypes";
import { useTradeActions } from "@/features/trading/hooks/useTradeActions";

// Temporary user ID to use until the backend provides a function
// This will be replaced with a function call in the future
const TEMP_USER_ID = "bef94636-8ca5-445f-a538-1991d81f2afe";

export default function TradeForm() {
  const { isLoading, error, orderResponse, placeOrder, setError } =
    useTradeActions();

  const [formData, setFormData] = useState<OrderFormData>({
    symbol: "",
    quantity: 1,
    side: "buy",
    orderType: "market",
    timeInForce: "gtc",
    limitPrice: "",
  });

  const [debugData, setDebugData] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setDebugData(null);

    try {
      setDebugData({ ...formData });

      await placeOrder(formData);
    } catch (err) {
      console.error("Form submission error:", err);
    }
  };

  const resetForm = () => {
    setFormData({
      symbol: "",
      quantity: 1,
      side: "buy",
      orderType: "market",
      timeInForce: "gtc",
      limitPrice: "",
    });
    setError(null);
    setDebugData(null);
  };

  return (
    <div className="max-w-xl mx-auto my-2">
      <Card>
        <CardHeader>
          <CardTitle>Place Stock Order</CardTitle>
          <CardDescription>
            Enter the details to place a stock order
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="symbol">Symbol</Label>
              <Input
                id="symbol"
                placeholder="e.g. AAPL"
                value={formData.symbol}
                onChange={(e) =>
                  setFormData({ ...formData, symbol: e.target.value })
                }
                className="uppercase"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                step="1"
                value={formData.quantity}
                onChange={(e) => {
                  const value =
                    e.target.value === "" ? "" : parseFloat(e.target.value);
                  setFormData({ ...formData, quantity: value });
                }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="side">Side</Label>
              <Select
                value={formData.side}
                onValueChange={(value) =>
                  setFormData({ ...formData, side: value as "buy" | "sell" })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select buy or sell" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="buy">Buy</SelectItem>
                  <SelectItem value="sell">Sell</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="orderType">Order Type</Label>
              <Select
                value={formData.orderType}
                onValueChange={(value) => {
                  setFormData({
                    ...formData,
                    orderType: value as "market" | "limit",
                    // Reset limit price if changing from limit to market
                    ...(value !== "limit" && { limitPrice: "" }),
                  });
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select order type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="market">Market</SelectItem>
                  <SelectItem value="limit">Limit</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.orderType === "limit" && (
              <div className="space-y-2">
                <Label htmlFor="limitPrice">Limit Price</Label>
                <Input
                  id="limitPrice"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={formData.limitPrice}
                  onChange={(e) =>
                    setFormData({ ...formData, limitPrice: e.target.value })
                  }
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="timeInForce">Time In Force</Label>
              <Select
                value={formData.timeInForce}
                onValueChange={(value) =>
                  setFormData({
                    ...formData,
                    timeInForce: value as "day" | "gtc" | "ioc" | "fok",
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select time in force" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">Day</SelectItem>
                  <SelectItem value="gtc">Good Till Cancelled</SelectItem>
                  <SelectItem value="ioc">Immediate or Cancel</SelectItem>
                  <SelectItem value="fok">Fill or Kill</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>

          <CardFooter className="flex justify-between">
            <Button type="button" variant="outline" onClick={resetForm}>
              Reset
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Placing Order..." : "Place Order"}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {debugData && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Debug: Order Data Sent</CardTitle>
            <CardDescription>Data being sent to API</CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-md overflow-auto text-xs">
              {JSON.stringify(debugData, null, 2)}
            </pre>
          </CardContent>
        </Card>
      )}

      {orderResponse && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Order Response</CardTitle>
            <CardDescription>Details of your placed order</CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-md overflow-auto text-xs">
              {JSON.stringify(orderResponse, null, 2)}
            </pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
