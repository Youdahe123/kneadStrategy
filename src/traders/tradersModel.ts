import { AssetClass } from "../assets/assetsModel";

enum OrderStatus {
  NEW = "new",
  PARTIALLY_FILLED = "partially_filled",
  FILLED = "filled",
  DONE_FOR_DAY = "done_for_day",
  CANCELED = "canceled",
  EXPIRED = "expired",
  REPLACED = "replaced",
  PENDING_CANCEL = "pending_cancel",
  PENDING_REPLACE = "pending_replace",
  PENDING_NEW = "pending_new",
  ACCEPTED = "accepted",
  STOPPED = "stopped",
  REJECTED = "rejected",
  SUSPENDED = "suspended",
  CALCULATED = "calculated",
  HELD = "held",
}

enum OrderType {
  MARKET = "market",
  LIMIT = "limit",
  STOP = "stop",
  STOP_LIMIT = "stop_limit",
  TRAILING_STOP = "trailing_stop",
}

enum TimeInForce {
  DAY = "day",
  GTC = "gtc",
  OPG = "opg",
  CLS = "cls",
  IOC = "ioc",
  FOK = "fok",
}

export enum OrderClass {
  SIMPLE = "simple",
  BRACKET = "bracket",
  OCO = "oco",
  OTO = "oto",
}

enum OrderSide {
  BUY = "buy",
  SELL = "sell",
}

export enum PositionSide {
  LONG = "long",
  SHORT = "short",
}

export interface TraderOrder {
  id: string;
  client_order_id: string;
  created_at: Date;
  updated_at: Date;
  submitted_at: Date;
  filled_at: Date | null;
  expired_at: Date | null;
  canceled_at: Date | null;
  failed_at: Date | null;
  replaced_at: Date | null;
  replaced_by: string | null;
  replaces: string | null;
  asset_id: string;
  symbol: string;
  asset_class: AssetClass;
  notional: string | null;
  qty: string | null;
  filled_qty: string;
  filled_avg_price: string | null;
  order_class: OrderClass;
  order_type: OrderType;
  type: OrderType;
  side: OrderSide;
  time_in_force: TimeInForce;
  limit_price: string | null;
  stop_price: string | null;
  trail_price: string | null;
  trail_percent: string | null;
  hwm: string | null;
  status: OrderStatus;
  extended_hours: boolean;
  legs?: TraderOrder[];
}

export interface TraderPosition {
  asset_id: string;
  symbol: string;
  exchange: string;
  asset_class: AssetClass;
  asset_marginable: boolean;
  qty: string;
  qty_available: string;
  side: PositionSide;
  market_value: string;
  cost_basis: string;
  unrealized_pl: string;
  unrealized_plpc: string;
  unrealized_intraday_pl: string;
  unrealized_intraday_plpc: string;
  current_price: string;
  lastday_price: string;
  change_today: string;
  swap_rate?: string; // LCT accounts only
  avg_entry_price_using?: string; // LCT accounts only
  usd?: USDPositionValuation; // non-USD accounts only
}

export interface USDPositionValuation {
  avg_entry_price: string;
  market_value: string;
  cost_basis: string;
  unrealized_pl: string;
  unrealized_intraday_pl: string;
  unrealized_plpc: string;
  unrealized_intraday_plpc: string;
  current_price: string;
  lastday_price: string;
  change_today: string;
}

export interface TraderPositions {
  as_of: Date;
  positions: Record<string, TraderPosition[]>;
}

export interface TraderPortfolioHistory {
  timestamp: number[];
  equity: number[];
  profit_loss: number[];
  profit_loss_pct: number[];
  base_value: number;
  base_value_asof: Date;
  timeframe: string;
}
