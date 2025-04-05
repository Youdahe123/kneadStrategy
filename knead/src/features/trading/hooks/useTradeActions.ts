import { useState, useCallback } from "react";
import { tradeService } from "../services/tradeService";
import { OrderFormData, OrderResponse } from "../types/TradeTypes";

export const useTradeActions = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderResponse, setOrderResponse] = useState<OrderResponse | null>(
    null
  );
  const [orders, setOrders] = useState<OrderResponse[]>([]);

  // Fetch all orders
  const fetchOrders = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await tradeService.getOrders();
      setOrders(data);
      return data;
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to fetch orders");
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Place an order
  const placeOrder = async (orderData: OrderFormData) => {
    setIsLoading(true);
    setError(null);
    setOrderResponse(null);

    try {
      // Validation
      if (!orderData.symbol.trim()) {
        throw new Error("Symbol is required");
      }

      if (orderData.quantity <= 0) {
        throw new Error("Quantity must be greater than 0");
      }

      if (
        orderData.orderType === "limit" &&
        (!orderData.limitPrice || parseFloat(orderData.limitPrice) <= 0)
      ) {
        throw new Error("Limit price is required for limit orders");
      }

      const response = await tradeService.placeOrder(orderData);
      setOrderResponse(response);
      return response;
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.details || err.response?.data?.error || err.message;
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // Cancel an order
  const cancelOrder = useCallback(
    async (orderId: string) => {
      setIsLoading(true);
      setError(null);
      try {
        await tradeService.cancelOrder(orderId);
        await fetchOrders(); // Refresh orders after cancellation
      } catch (err: any) {
        setError(err.response?.data?.error || "Failed to cancel order");
      } finally {
        setIsLoading(false);
      }
    },
    [fetchOrders]
  );

  // Cancel all orders
  const cancelAllOrders = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      await tradeService.cancelAllOrders();
      await fetchOrders(); // Refresh orders after cancellation
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to cancel orders");
    } finally {
      setIsLoading(false);
    }
  }, [fetchOrders]);

  return {
    isLoading,
    error,
    orderResponse,
    orders,
    fetchOrders,
    placeOrder,
    cancelOrder,
    cancelAllOrders,
    setError,
  };
};
