export interface OrderResponse {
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

export interface OrderFormData {
  symbol: string;
  quantity: number;
  side: "buy" | "sell";
  orderType: "market" | "limit";
  timeInForce: "day" | "gtc" | "ioc" | "fok";
  limitPrice?: string;
}

export type FilterSide = "all" | "buy" | "sell";
export type FilterStatus = "all" | "filled" | "open" | "canceled";
