import axios, { AxiosResponse } from "axios";
import { AlpacaTraderClient } from "../alpacaTraderClient";
import {
  MarketAuctions,
  MarketBars,
  MarketConditions,
  MarketQuotes,
  MarketTrades,
  MarketExchanges,
  MarketSnapshots,
} from "./marketsModel";

export interface GetMarketAuctionsPathParams {
  symbol: string;
}

export enum AuctionsSortType {
  ASCENDING = "asc",
  DESCENDING = "desc",
}

export interface GetMarketAuctionsQuery {
  start?: string; // RFC-3339 format
  end?: string; // RFC-3339 format
  limit?: number; // max results, default 10000
  feed?: string; // e.g. 'iex', 'sip' (optional)
  currency?: string; // default 'USD'
  page_token?: string; // for pagination
  sort?: AuctionsSortType;
}

export interface GetAllMarketQuotesQuery {
  symbols: string;
  start?: Date;
  end?: Date;
  limit?: number;
  asof?: string;
  feed?: GetMarketQuotesFeedType;
  currency?: string;
  page_token?: string;
  sort?: MarketQuotesSortType;
}

export interface GetLatestMarketQuotesQuery {
  symbols: string;
  feed?: string;
  currency?: string;
}

enum MarketBarsAdjustment {
  RAW = "raw",
  SPLIT = "split",
  DIVIDEND = "dividend",
  ALL = "all",
}

type MarketBarsSortType = AuctionsSortType;
enum MarketBarsFeedType {
  SIP = "sip",
  IEX = "iex",
  OTC = "OTC",
  BOATS = "boats",
}

export interface GetAllMarketBarsQuery {
  symbol: string;
  timeframe?: string;
  start?: string;
  end?: string;
  limit?: number;
  adjustment?: MarketBarsAdjustment;
  asof?: string;
  sort?: MarketBarsSortType;
  feed?: MarketBarsFeedType;
  currency?: string;
}

export type GetMarketLatestBarsQuery = GetLatestMarketQuotesQuery;

enum GetMarketConditionsPathParamsTickType {
  TRADE = "trade",
  QUOTE = "quote",
}

export interface GetMarketConditionsPathParams {
  ticktype: GetMarketConditionsPathParamsTickType;
}

export interface GetMarketConditionsQuery {
  tape: "A" | "B" | "C";
}

export type MarketQuotesSortType = MarketBarsSortType;
export type GetMarketQuotesFeedType = MarketBarsFeedType;

enum GetMarketSnapshotsQueryType {
  SIP = "sip",
  IEX = "iex",
  OTC = "OTC",
  DELAYED_SIP = "delayed_sip",
}

export interface GetMarketSnapshotsQuery {
  symbols: string;
  feed: GetMarketSnapshotsQueryType;
  currency: string;
}

export interface GetAllMarketTradesQuery {
  symbol: string;
  timeframe?: string;
  start?: string;
  end?: string;
  limit?: number;
  adjustment?: MarketBarsAdjustment;
  asof?: string;
  sort?: MarketBarsSortType;
  feed?: MarketBarsFeedType;
  currency?: string;
}

export interface GetLatestMarketTradesQuery {
  symbol: string;
  timeframe?: string;
  start?: string;
  end?: string;
  limit?: number;
  adjustment?: MarketBarsAdjustment;
  asof?: string;
  sort?: MarketBarsSortType;
  feed?: MarketBarsFeedType;
  currency?: string;
}

export class MarketsService {
  private alpacaClient = AlpacaTraderClient.getInstance();

  public async getMarketAuctions(
    getMarketAuctionsPathParams: GetMarketAuctionsPathParams,
    getMarketAuctionsQuery: GetMarketAuctionsQuery,
  ): Promise<MarketAuctions> {
    const { symbol } = getMarketAuctionsPathParams;
    const credentials = this.alpacaClient.getCredentials();

    const response: AxiosResponse<MarketAuctions> = await axios.get(
      `https://data.alpaca.markets/v2/stocks/${symbol}/auctions`,
      {
        params: getMarketAuctionsQuery,
        headers: {
          "APCA-API-KEY-ID": credentials.keyId,
          "APCA-API-SECRET-KEY": credentials.secretKey,
        },
      },
    );
    return response.data;
  }

  public async getAllMarketBars(
    getAllMarketBarsQuery: GetAllMarketBarsQuery,
  ): Promise<MarketBars[]> {
    return this.alpacaClient.barDataHistorical(getAllMarketBarsQuery);
  }

  public async getLatestBars(
    getLatestBarsQuery: GetMarketLatestBarsQuery,
  ): Promise<Partial<MarketBars>> {
    const credentials = this.alpacaClient.getCredentials();

    const response: AxiosResponse<Partial<MarketBars>> = await axios.get(
      `https://data.alpaca.markets/v2/stocks/bars/latest`,
      {
        params: getLatestBarsQuery,
        headers: {
          "APCA-API-KEY-ID": credentials.keyId,
          "APCA-API-SECRET-KEY": credentials.secretKey,
        },
      },
    );
    return response.data;
  }

  public async getMarketConditions(
    getMarketConditionsPathParams: GetMarketConditionsPathParams,
    getMarketConditionsQuery: GetMarketConditionsQuery,
  ): Promise<MarketConditions> {
    const { ticktype } = getMarketConditionsPathParams;
    const credentials = this.alpacaClient.getCredentials();
    const response: AxiosResponse<MarketConditions> = await axios.get(
      `https://data.alpaca.markets/v2/stocks/meta/conditions/${ticktype}`,
      {
        params: getMarketConditionsQuery,
        headers: {
          "APCA-API-KEY-ID": credentials.keyId,
          "APCA-API-SECRET-KEY": credentials.secretKey,
        },
      },
    );
    return response.data;
  }

  public async getMarketExchanges(): Promise<MarketExchanges> {
    const credentials = this.alpacaClient.getCredentials();

    const response: AxiosResponse<MarketExchanges> = await axios.get(
      "https://data.alpaca.markets/v2/stocks/exchanges",
      {
        headers: {
          "APCA-API-KEY-ID": credentials.keyId,
          "APCA-API-SECRET-KEY": credentials.secretKey,
        },
      },
    );
    return response.data;
  }

  public async getAllMarketQuotes(
    getAllMarketQuotesQuery: GetAllMarketQuotesQuery,
  ): Promise<MarketQuotes[]> {
    const credentials = this.alpacaClient.getCredentials();

    const response: AxiosResponse<MarketQuotes[]> = await axios.get(
      `https://data.alpaca.markets/v2/stocks/quotes`,
      {
        params: getAllMarketQuotesQuery,
        headers: {
          "APCA-API-KEY-ID": credentials.keyId,
          "APCA-API-SECRET-KEY": credentials.secretKey,
        },
      },
    );

    return response.data;
  }

  public async getLatestMarketQuotes(
    getLatestMarketQuotesQuery: GetLatestMarketQuotesQuery,
  ): Promise<MarketQuotes> {
    const credentials = this.alpacaClient.getCredentials();

    const response: AxiosResponse<MarketQuotes> = await axios.get(
      `https://data.alpaca.markets/v2/stocks/quotes/latest`,
      {
        params: getLatestMarketQuotesQuery,
        headers: {
          "APCA-API-KEY-ID": credentials.keyId,
          "APCA-API-SECRET-KEY": credentials.secretKey,
        },
      },
    );
    return response.data;
  }

  public async getMarketSnapshots(
    getMarketSnapshotsQuery: GetMarketSnapshotsQuery,
  ): Promise<MarketSnapshots> {
    const credentials = this.alpacaClient.getCredentials();

    const response: AxiosResponse<MarketSnapshots> = await axios.get(
      "https://data.alpaca.markets/v2/stocks/snapshots",
      {
        params: getMarketSnapshotsQuery,
        headers: {
          "APCA-API-KEY-ID": credentials.keyId,
          "APCA-API-SECRET-KEY": credentials.secretKey,
        },
      },
    );
    return response.data;
  }

  public async getAllMarketTrades(
    getAllMarketTradesQuery: GetAllMarketTradesQuery,
  ): Promise<MarketTrades[]> {
    const credentials = this.alpacaClient.getCredentials();

    const response: AxiosResponse<MarketTrades[]> = await axios.get(
      `https://data.alpaca.markets/v2/stocks/trades`,
      {
        params: getAllMarketTradesQuery,
        headers: {
          "APCA-API-KEY-ID": credentials.keyId,
          "APCA-API-SECRET-KEY": credentials.secretKey,
        },
      },
    );
    return response.data;
  }

  public async getLatestMarketTrades(
    getLatestMarketTradesQuery: GetLatestMarketTradesQuery,
  ): Promise<MarketTrades> {
    const credentials = this.alpacaClient.getCredentials();

    const response: AxiosResponse<MarketTrades> = await axios.get(
      `https://data.alpaca.markets/v2/stocks/trades/latest`,
      {
        params: getLatestMarketTradesQuery,
        headers: {
          "APCA-API-KEY-ID": credentials.keyId,
          "APCA-API-SECRET-KEY": credentials.secretKey,
        },
      },
    );
    return response.data;
  }
}
