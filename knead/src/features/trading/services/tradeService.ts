import axios from "axios";
import {
  OrderFormData,
  OrderResponse,
} from "@/features/trading/types/TradeTypes";

const API_BASE_URL = "http://localhost:3001";

export const tradeService = {
  // Get all orders
  getOrders: async (): Promise<OrderResponse[]> => {
    const response = await axios.get(`${API_BASE_URL}/trader/orders`);
    return response.data;
  },

  getOrderById: async (orderId: string): Promise<OrderResponse> => {
    const response = await axios.get(
      `${API_BASE_URL}/trader/orders/${orderId}`
    );
    return response.data;
  },

  // Place an order
  placeOrder: async (orderData: OrderFormData): Promise<OrderResponse> => {
    const payload = {
      symbol: orderData.symbol.toUpperCase(),
      qty: orderData.quantity,
      side: orderData.side,
      type: orderData.orderType,
      time_in_force: orderData.timeInForce,
      ...(orderData.orderType === "limit" && {
        limit_price: orderData.limitPrice,
      }),
    };

    const response = await axios.post(`${API_BASE_URL}/trader/orders`, payload);
    return response.data;
  },

  // Cancel an order
  cancelOrder: async (orderId: string): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/trader/orders/${orderId}`);
  },

  // Cancel all orders
  cancelAllOrders: async (): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/trader/orders`);
  },
};
