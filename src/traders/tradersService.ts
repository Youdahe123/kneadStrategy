import axios, { AxiosResponse } from "axios";
import { AlpacaTraderClient } from "../alpacaTraderClient";
import {
  TraderOrder,
  OrderClass,
  USDPositionValuation,
  TraderPositions,
  TraderPortfolioHistory,
  PositionSide,
} from "./tradersModel";
import { AssetClass } from "../assets/assetsModel";

export interface CreateOrderPathParams {
  account_id: string;
}

export enum IntraDayReporting {
  MARKET_HOURS = "market_hours",
  EXTENDED_HOURS = "extended_hours",
  CONTINUOUS = "continuous",
}

export enum PnlReset {
  NO_RESET = "no_reset",
  PER_DAY = "per_day",
}

enum CreateOrderRequestBodySide {
  BUY = "buy",
  SELL = "sell",
  BUY_MINUS = "buy_minus",
  SELL_PLUS = "sell_plus",
  SELL_SHORT = "sell_short",
  SELL_SHORT_EXEMPT = "sell_short_exempt",
  UNDISCLOSED = "undisclosed",
  CROSS = "cross",
  CROSS_SHORT = "cross_short",
}

enum CreateOrderRequestBodyType {
  MARKET = "market",
  LIMIT = "limit",
  STOP = "stop",
  STOP_LIMIT = "stop_limit",
  TRAILING_STOP = "trailing_stop",
}

enum TakeProfit {
  LIMIT_PRICE = "limit_price",
}

enum StopLoss {
  STOP_PRICE = "stop_price",
  LIMIT_PRICE = "limit_price",
}

enum PositionIntent {
  BUY_TO_OPEN = "buy_to_open",
  BUY_TO_CLOSE = "buy_to_close",
  SELL_TO_OPEN = "sell_to_open",
  SELL_TO_CLOSE = "sell_to_close",
}

enum CommisionType {
  NOTIONAL = "notional",
  QTY = "qty",
  BPS = "bps",
}

export interface CreateOrderRequestBody {
  symbol: string;
  qty: string;
  side: CreateOrderRequestBodySide;
  type: CreateOrderRequestBodyType;
  time_in_force: string;
  limit_price: string;
  stop_price: string;
  trail_price: string;
  trail_percent: string;
  extended_hours: boolean;
  client_order_id: string;
  order_class: OrderClass;
  legs: TraderOrder[];
  take_profit: TakeProfit;
  stop_loss: StopLoss;
  commission: string;
  commision_type: CommisionType;
  source: string;
  instructions: string;
  subtag: string;
  swap_fee_bps: string;
  position_intent: PositionIntent;
}

export type GetAllOrdersPathParams = CreateOrderPathParams;

export enum GetAllOrdersStatus {
  OPEN = "open",
  CLOSED = "closed",
  ALL = "all",
}

export enum GetAllOrdersDirection {
  ASC = "asc",
  DESC = "desc",
}

export interface GetAllOrdersQueryParams {
  status: GetAllOrdersStatus;
  limit: number;
  after: Date;
  until: Date;
  direction: GetAllOrdersDirection;
  nested: boolean;
  symbols: string;
  qty_above: string;
  qty_below: string;
  substag: string;
}

export interface CancelAllOrdersMessage {
  message: string;
}

export type GetOrderPathParams = GetAllOrdersPathParams & { order_id: string };

export type CancelAllOrderPathParams = GetAllOrdersPathParams;

export type CancelOrderPathParams = GetOrderPathParams;

export type CancelOrderMessage = CancelAllOrdersMessage;

export type ListOpenPositionsPathParams = GetAllOrdersPathParams;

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

export type GetAnOpenPositionPathParams = GetAllOrdersPathParams & {
  symbol_or_asset_id: string;
};

export type CloseAllOpenPositionsPathParams = GetAllOrdersPathParams;

export type CloseAllOpenPositionsQueryParams = {
  cancel_orders: boolean;
};

export type CloseAllOpenPositionsMessage = CancelOrderMessage;

export type CloseAnOpenPositionMessage = CloseAllOpenPositionsMessage;

export type CloseAnOpenPositionPathParams = GetAnOpenPositionPathParams;

export type ExerciseAnOptionsPositionPathParams = GetAllOrdersPathParams & {
  symbol_or_contract_id: string;
};

export interface ExerciseAnOptionsRequestBody {
  commision: string;
}

export type EstimateAnOrderPathParams = CreateOrderPathParams;

export type EstimateAnOrderRequestBody = Partial<TraderOrder>;

export interface FetchAllAccountsPositionsQueryParams {
  page: number;
}

export type GetAccountPortfolioHistoryPathParams = CreateOrderPathParams;

export interface GetAccountPortfolioHistoryQueryParams {}

export class TradersService {
  private alpacaClient = AlpacaTraderClient.getInstance();
  private BASE_URL = "https://broker-api.alpaca.markets/v1";
  private HEADERS = {
    "Content-Type": "application/json",
    Authorization: `Basic ${Buffer.from(`${this.alpacaClient.getCredentials().keyId}:${this.alpacaClient.getCredentials().secretKey}`).toString("base64")}`,
  };

  public async createOrder(
    createOrderPathParams: CreateOrderPathParams,
    createOrderRequestBody: CreateOrderRequestBody,
  ): Promise<TraderOrder> {
    const { account_id } = createOrderPathParams;
    const url = `${this.BASE_URL}/trading/accounts/${account_id}/orders`;
    const response: AxiosResponse<TraderOrder> = await axios.post(
      url,
      createOrderRequestBody,
      {
        headers: this.HEADERS,
      },
    );
    return response.data;
  }

  public async getAllOrders(
    getAllOrdersPathParams: GetAllOrdersPathParams,
    getAllOrdersQueryParams: GetAllOrdersQueryParams,
  ): Promise<TraderOrder[]> {
    const { account_id } = getAllOrdersPathParams;
    const url = `${this.BASE_URL}/trading/accounts/${account_id}/orders`;

    const response: AxiosResponse<TraderOrder[]> = await axios.get(url, {
      params: getAllOrdersQueryParams,
      headers: this.HEADERS,
    });

    return response.data;
  }

  public async getOrder(
    getOrderPathParams: GetOrderPathParams,
  ): Promise<TraderOrder> {
    const { account_id, order_id } = getOrderPathParams;
    const url = `${this.BASE_URL}/trading/accounts/${account_id}/orders/${order_id}`;
    const response: AxiosResponse<TraderOrder> = await axios.get(url, {
      headers: this.HEADERS,
    });
    return response.data;
  }

  public async cancelAllOrders(
    cancelAllOrderPathParams: CancelAllOrderPathParams,
  ): Promise<CancelAllOrdersMessage> {
    const { account_id } = cancelAllOrderPathParams;
    const url = `${this.BASE_URL}/trading/accounts/${account_id}/orders`;
    await axios.delete(url, {
      headers: this.HEADERS,
    });
    return {
      message: "All orders cancelled successfully",
    };
  }

  public async cancelOrder(
    cancelOrderPathParams: CancelOrderPathParams,
  ): Promise<CancelOrderMessage> {
    const { account_id, order_id } = cancelOrderPathParams;
    const url = `${this.BASE_URL}/trading/accounts/${account_id}/orders/${order_id}`;
    await axios.delete(url, {
      headers: this.HEADERS,
    });
    return {
      message: "Order cancelled successfully",
    };
  }

  public async listOpenPositions(
    listOpenPositionsPathParams: ListOpenPositionsPathParams,
  ): Promise<TraderPosition[]> {
    const { account_id } = listOpenPositionsPathParams;
    const url = `${this.BASE_URL}/trading/accounts/${account_id}/positions`;
    const response: AxiosResponse<TraderPosition[]> = await axios.get(url, {
      headers: this.HEADERS,
    });
    return response.data;
  }

  public async getAnOpenPosition(
    getAnOpenPositionPathParams: GetAnOpenPositionPathParams,
  ): Promise<TraderPosition> {
    const { account_id, symbol_or_asset_id } = getAnOpenPositionPathParams;
    const url = `${this.BASE_URL}/trading/accounts/${account_id}/positions/${symbol_or_asset_id}`;
    const response: AxiosResponse<TraderPosition> = await axios.get(url, {
      headers: this.HEADERS,
    });
    return response.data;
  }

  public async closeAllOpenPositions(
    closeAllOpenPositionsPathParams: CloseAllOpenPositionsPathParams,
    closeAllOpenPositionsQueryParams: CloseAllOpenPositionsQueryParams,
  ): Promise<CloseAllOpenPositionsMessage> {
    const { account_id } = closeAllOpenPositionsPathParams;
    const url = `${this.BASE_URL}/trading/accounts/${account_id}/positions`;
    await axios.delete(url, {
      params: closeAllOpenPositionsQueryParams,
      headers: this.HEADERS,
    });
    return { message: "All positions closed successfully" };
  }

  public async closeAnOpenPosition(
    closeAnOpenPositionPathParams: CloseAnOpenPositionPathParams,
  ): Promise<CloseAnOpenPositionMessage> {
    const { account_id, symbol_or_asset_id } = closeAnOpenPositionPathParams;
    const url = `${this.BASE_URL}/trading/accounts/${account_id}/positions/${symbol_or_asset_id}`;
    await axios.delete(url, {
      headers: this.HEADERS,
    });
    return { message: "Position closed successfully" };
  }

  public async exerciseAnOptionsPosition(
    exerciseAnOptionsPositionPathParams: ExerciseAnOptionsPositionPathParams,
    exerciseAnOptionsRequestBody: ExerciseAnOptionsRequestBody,
  ): Promise<null> {
    const { account_id, symbol_or_contract_id } =
      exerciseAnOptionsPositionPathParams;
    const url = `${this.BASE_URL}/trading/accounts/${account_id}/positions/${symbol_or_contract_id}/exercise`;
    const response: AxiosResponse<null> = await axios.post(
      url,
      exerciseAnOptionsRequestBody,
      {
        headers: this.HEADERS,
      },
    );
    return response.data;
  }

  public async estimateAnOrder(
    estimateAnOrderPathParams: EstimateAnOrderPathParams,
    estimateAnOrderRequestBody: EstimateAnOrderRequestBody,
  ): Promise<TraderOrder> {
    const { account_id } = estimateAnOrderPathParams;
    const url = `${this.BASE_URL}/trading/accounts/${account_id}/orders/estimate`;
    const response: AxiosResponse<TraderOrder> = await axios.post(
      url,
      estimateAnOrderRequestBody,
      {
        headers: this.HEADERS,
      },
    );
    return response.data;
  }

  public async fetchAllAccountsPositions(
    fetchAllAccountsPositionsQueryParams: FetchAllAccountsPositionsQueryParams,
  ): Promise<TraderPositions> {
    const url = `${this.BASE_URL}/trading/accounts/positions`;
    const response: AxiosResponse<TraderPositions> = await axios.get(url, {
      params: fetchAllAccountsPositionsQueryParams,
      headers: this.HEADERS,
    });
    return response.data;
  }

  public async getAccountPortfolioHistory(
    getAccountPortfolioHistoryPathParams: GetAccountPortfolioHistoryPathParams,
    getAccountPortfolioHistoryQueryParams: GetAccountPortfolioHistoryQueryParams,
  ): Promise<TraderPortfolioHistory> {
    const { account_id } = getAccountPortfolioHistoryPathParams;
    const url = `${this.BASE_URL}/trading/accounts/${account_id}/portfolio/history`;
    const response: AxiosResponse<TraderPortfolioHistory> = await axios.get(
      url,
      {
        params: getAccountPortfolioHistoryQueryParams,
        headers: this.HEADERS,
      },
    );
    return response.data;
  }
}
