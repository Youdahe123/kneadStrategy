import { useState, useEffect } from "react";
import { tradeService } from "../services/tradeService";
import { OrderResponse } from "../types/TradeTypes";
import { formatDate } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  ArrowDownRight,
  ArrowUpRight,
  Clock,
  Check,
  X,
  AlertTriangle,
} from "lucide-react";

interface TradeDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId?: string;
}

export default function TradeDetailsModal({
  isOpen,
  onClose,
  orderId,
}: TradeDetailsModalProps) {
  const [trade, setTrade] = useState<OrderResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTradeDetails = async () => {
      if (!orderId) return;

      setLoading(true);
      setError(null);

      try {
        const tradeDetails = await tradeService.getOrderById(orderId);
        setTrade(tradeDetails);
      } catch (err: any) {
        console.error("Error fetching trade details:", err);
        setError(err.message || "Failed to fetch trade details");
      } finally {
        setLoading(false);
      }
    };

    if (isOpen && orderId) {
      fetchTradeDetails();
    }
  }, [isOpen, orderId]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "filled":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "partially_filled":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "new":
      case "accepted":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "pending_new":
      case "held":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      case "canceled":
      case "expired":
      case "rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "filled":
        return <Check className="h-4 w-4" />;
      case "partially_filled":
        return <Clock className="h-4 w-4" />;
      case "new":
      case "accepted":
        return <Clock className="h-4 w-4" />;
      case "pending_new":
      case "held":
        return <Clock className="h-4 w-4" />;
      case "canceled":
      case "expired":
        return <X className="h-4 w-4" />;
      case "rejected":
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const formatCurrency = (value: string | number | undefined | null) => {
    if (!value) return "N/A";
    return `$${parseFloat(value.toString()).toFixed(2)}`;
  };

  const formatQuantity = (value: string | number | undefined | null) => {
    if (!value) return "0";
    return parseFloat(value.toString()).toFixed(2);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md md:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Trade Details</DialogTitle>
          <DialogDescription>
            Complete information about this trade
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <div className="py-8 flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : error ? (
          <div className="py-8 text-center text-red-500">
            <AlertTriangle className="h-12 w-12 mx-auto mb-2" />
            <p>{error}</p>
          </div>
        ) : trade ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold">{trade.symbol}</h3>
                <p className="text-sm text-muted-foreground">
                  Order ID: {trade.id}
                </p>
              </div>
              <Badge className={getStatusColor(trade.status)}>
                <span className="flex items-center gap-1">
                  {getStatusIcon(trade.status)}
                  <span className="capitalize">
                    {trade.status.replace("_", " ")}
                  </span>
                </span>
              </Badge>
            </div>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Order Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Type</p>
                    <div
                      className={`flex items-center gap-1 font-medium ${
                        trade.side === "buy" ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {trade.side === "buy" ? (
                        <ArrowDownRight className="h-4 w-4" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4" />
                      )}
                      <span className="capitalize">
                        {trade.side} {trade.type}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Time in Force
                    </p>
                    <p className="font-medium uppercase">
                      {trade.time_in_force}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Quantity</p>
                    <p className="font-medium">
                      {formatQuantity(trade.qty)} shares
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Filled Quantity
                    </p>
                    <p className="font-medium">
                      {formatQuantity(trade.filled_qty)} shares
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Price</p>
                    <p className="font-medium">
                      {trade.type === "market"
                        ? "Market Price"
                        : formatCurrency(trade.limit_price)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Avg. Fill Price
                    </p>
                    <p className="font-medium">
                      {formatCurrency(trade.filled_avg_price)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Trade Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <p className="text-sm text-muted-foreground">Created</p>
                    <p className="text-sm">{formatDate(trade.created_at)}</p>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <p className="text-sm text-muted-foreground">Updated</p>
                    <p className="text-sm">{formatDate(trade.updated_at)}</p>
                  </div>
                  {trade.submitted_at && (
                    <>
                      <Separator />
                      <div className="flex justify-between">
                        <p className="text-sm text-muted-foreground">
                          Submitted
                        </p>
                        <p className="text-sm">
                          {formatDate(trade.submitted_at)}
                        </p>
                      </div>
                    </>
                  )}
                  {trade.filled_at && (
                    <>
                      <Separator />
                      <div className="flex justify-between">
                        <p className="text-sm text-muted-foreground">Filled</p>
                        <p className="text-sm">{formatDate(trade.filled_at)}</p>
                      </div>
                    </>
                  )}
                  {trade.canceled_at && (
                    <>
                      <Separator />
                      <div className="flex justify-between">
                        <p className="text-sm text-muted-foreground">
                          Canceled
                        </p>
                        <p className="text-sm">
                          {formatDate(trade.canceled_at)}
                        </p>
                      </div>
                    </>
                  )}
                  {trade.expired_at && (
                    <>
                      <Separator />
                      <div className="flex justify-between">
                        <p className="text-sm text-muted-foreground">Expired</p>
                        <p className="text-sm">
                          {formatDate(trade.expired_at)}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            <CardFooter className="px-0 pb-0 pt-2">
              <Button variant="outline" onClick={onClose} className="w-full">
                Close
              </Button>
            </CardFooter>
          </div>
        ) : (
          <div className="py-8 text-center text-muted-foreground">
            <p>No trade information available</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
