export enum AssetStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  ALL = "ALL",
}

export enum OptionContractStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

export enum AssetClass {
  US_EQUITY = "us_equity",
  CRYPTO = "crypto",
  US_OPTION = "us_option",
}

enum CryptoExchange {
  ETSX = "ETSX",
  FTXU = "FTXU",
}

enum StockExchange {
  AMEX = "AMEX",
  ARCA = "ARCA",
  BATS = "BATS",
  NYSE = "NYSE",
  NASDAQ = "NASDAQ",
  NYSEARCA = "NYSEARCA",
  OTC = "OTC",
}

enum AssetAttribute {
  PTP_NO_EXCEPTION = "ptp_no_exception",
  PTP_WITH_EXCEPTION = "ptp_with_exception",
  IPO = "ipo",
  HAS_OPTIONS = "has_options",
  OPTIONS_LATE_CLOSE = "options_late_close",
}

export interface Asset {
  id: string;
  class: AssetClass;
  exchange: StockExchange | CryptoExchange;
  symbol: string;
  name: string;
  status: AssetStatus;
  tradable: boolean;
  marginable: boolean;
  shortable: boolean;
  easy_to_borrow: boolean;
  fractionable: boolean;
  min_order_size: string;
  min_trade_increment: string;
  price_increment: string;
  maintenance_margin_requirement: number;
  margin_requirement_long: string;
  margin_requirement_short: string;
  attributes: AssetAttribute[];
}

export enum OptionType {
  CALL = "call",
  PUT = "put",
}

export enum ContractType {
  STANDARD = "standard",
  MINI = "mini",
  JUMBO = "jumbo",
}

export enum SettlementType {
  DELIVERABLE = "deliverable",
  CASH = "cash",
  EXCHANGE_OF_FUTURES = "exchange_of_futures",
}

export enum OptionStyle {
  AMERICAN = "american",
  EUROPEAN = "european",
}

export interface OptionContract {
  id: string;
  symbol: string;
  underlying_symbol: string;
  root_symbol: string;
  asset_id: string;
  asset_class: string;
  exchange: string;
  expiration_date: string;
  strike_price: string;
  type: OptionType;
  style: OptionStyle;
  contract_size: string;
  contract_type: ContractType;
  exercise_style: string;
  shares_per_contract: string;
  open_interest: string;
  close_price: string;
  close_price_date: string;
  ask_price: string;
  ask_size: string;
  bid_price: string;
  bid_size: string;
  midpoint_price: string;
  quote_timestamp: string;
  settlement_type: SettlementType;
  settlement_date: string;
  updated_at: string;
  status: string;
  cfi_code: string;
  created_at: string;
}

export enum AssetsFeedType {
  OPRA = "opra",
  SIP = "sip",
}

export interface Bar {
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  timestamp: string;
}

export interface Quote {
  ask_price: number;
  ask_size: number;
  bid_price: number;
  bid_size: number;
  timestamp: string;
}

export interface Trade {
  price: number;
  size: number;
  timestamp: string;
}

export interface Greeks {
  delta: number;
  gamma: number;
  theta: number;
  vega: number;
}

export interface OptionSnapshot {
  dailyBar?: Bar;
  greeks?: Greeks;
  impliedVolatility?: number;
  latestQuote?: Quote;
  latestTrade?: Trade;
  minuteBar?: Bar;
  prevDailyBar?: Bar;
}

export interface OptionChain {
  snapshots: OptionSnapshot;
  next_page_token?: string;
}
