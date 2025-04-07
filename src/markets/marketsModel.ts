import { OptionSnapshot } from "../assets/assetsModel";

interface OpeningAuction {
  t: Date;
  x: string;
  p: number;
  s: number;
  c: string;
}

type ClosingAuction = OpeningAuction;

export interface Auction {
  d: Date;
  o: OpeningAuction[];
  c: ClosingAuction[];
}

export interface MarketAuctions {
  symbol: string;
  auctions: Auction[];
  currency: string;
  next_page_token?: string;
}

interface Bar {
  t: Date;
  o: number;
  h: number;
  l: number;
  c: number;
  v: number;
  n: number;
  vw: number;
}

export interface MarketBars {
  bars: Bar[];
  next_page_token: string | null;
  currency: string;
}

export type MarketConditions = Record<string, string>;

export type MarketExchanges = MarketConditions;

export type MarketSnapshots = Partial<OptionSnapshot>;

enum TradeUpdate {
  CANCELED = "canceled",
  INCORRECT = "incorrect",
  CORRECTED = "corrected",
}

interface Trades {
  t: Date;
  x: string;
  p: number;
  s: number;
  i: number;
  c: string[];
  z: "A" | "B" | "C" | "O";
  u?: TradeUpdate;
}

export interface MarketTrades {
  trades: Trades;
  currency: string;
}

export interface Quote {
  t: Date;
  bx: string;
  bp: number;
  bs: number;
  ax: string;
  ap: number;
  as: number;
  c: string[];
  z: "A" | "B" | "C" | "O";
}

export interface MarketQuotes {
  quotes: Quote[];
  currency: string;
  next_page_token: string | null;
}
