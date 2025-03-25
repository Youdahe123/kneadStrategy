import { useState } from "react";
import axios from "axios";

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

interface OrderResponse {
  id: string;
  client_order_id: string;
  created_at: string;
  updated_at: string;
  submitted_at: string;
  filled_at: string | null;
  expired_at: string | null;
  canceled_at: string | null;
  failed_at: string | null;
  asset_id: string;
  symbol: string;
  asset_class: string;
  qty: string;
  filled_qty: string;
  type: string;
  side: string;
  time_in_force: string;
  limit_price: string | null;
  stop_price: string | null;
  filled_avg_price: string | null;
  status: string;
  extended_hours: boolean;
  legs: any[] | null;
  trail_percent: string | null;
  trail_price: string | null;
  hwm: string | null;
}

// Temporary user ID to use until the backend provides a function
// This will be replaced with a function call in the future
const TEMP_USER_ID = "bef94636-8ca5-445f-a538-1991d81f2afe";

export default function TradeForm() {
  // Form state
  const [symbol, setSymbol] = useState("");
  const [quantity, setQuantity] = useState<number>(1);
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [orderType, setOrderType] = useState<"market" | "limit">("market");
  const [timeInForce, setTimeInForce] = useState<"day" | "gtc" | "ioc" | "fok">(
    "day"
  );
  const [limitPrice, setLimitPrice] = useState<string>("");

  // API response state
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderResponse, setOrderResponse] = useState<OrderResponse | null>(
    null
  );
  const [debugData, setDebugData] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setOrderResponse(null);
    setDebugData(null);

    try {
      // Validate form
      if (!symbol.trim()) {
        throw new Error("Symbol is required");
      }

      if (quantity <= 0) {
        throw new Error("Quantity must be greater than 0");
      }

      if (
        orderType === "limit" &&
        (!limitPrice || parseFloat(limitPrice) <= 0)
      ) {
        throw new Error("Limit price is required for limit orders");
      }

      let orderData: any = {
        account_id: TEMP_USER_ID, // Add the account_id parameter
        symbol: symbol.toUpperCase(),
        qty: quantity,
        side,
        type: orderType,
        time_in_force: timeInForce,
      };

      // Add limit price explicitly when order type is limit
      if (orderType === "limit") {
        orderData.limit_price = limitPrice;
      }

      // For debugging, save the order data
      setDebugData(orderData);

      // Submit order to API
      const response = await axios.post(
        "http://localhost:3001/paper/orders",
        orderData
      );

      setOrderResponse(response.data);
    } catch (err: any) {
      console.error("Error placing order:", err);
      setError(
        err.response?.data?.details || err.response?.data?.error || err.message
      );
    } finally {
      setIsLoading(false);
    }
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
                value={symbol}
                onChange={(e) => setSymbol(e.target.value)}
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
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="side">Side</Label>
              <Select
                value={side}
                onValueChange={(value) => setSide(value as "buy" | "sell")}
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
                value={orderType}
                onValueChange={(value) => {
                  setOrderType(value as "market" | "limit");
                  // Reset limit price if changing from limit to market
                  if (value !== "limit") {
                    setLimitPrice("");
                  }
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

            {orderType === "limit" && (
              <div className="space-y-2">
                <Label htmlFor="limitPrice">Limit Price</Label>
                <Input
                  id="limitPrice"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={limitPrice}
                  onChange={(e) => setLimitPrice(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="timeInForce">Time In Force</Label>
              <Select
                value={timeInForce}
                onValueChange={(value) =>
                  setTimeInForce(value as "day" | "gtc" | "ioc" | "fok")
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
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setSymbol("");
                setQuantity(1);
                setSide("buy");
                setOrderType("market");
                setTimeInForce("day");
                setLimitPrice("");
                setOrderResponse(null);
                setError(null);
                setDebugData(null);
              }}
            >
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
