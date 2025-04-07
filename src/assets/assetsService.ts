import {
  Asset,
  AssetStatus,
  AssetClass,
  OptionContract,
  OptionChain,
  OptionType,
  OptionStyle,
  AssetsFeedType,
  OptionSnapshot,
  OptionContractStatus,
} from "./assetsModel";
import axios, { AxiosResponse } from "axios";
import { AlpacaBrokerClient } from "../alpacaBrokerClient";
import _ from "lodash";

export interface GetOptionContractQuery {
  underlying_symbols?: string[];
  show_deliverables?: boolean;
  status?: OptionContractStatus;
  expiration_date?: Date;
  expiration_date_gte?: Date;
  expiration_date_lte?: Date;
  root_symbol?: string;
  type?: OptionType;
  style?: OptionStyle;
  strike_price_gte?: string;
  strike_price_lte?: string;
  page_token?: string;
  limit?: number;
  ppind?: boolean;
}

export interface GetOptionChainPathParams {
  underlying_symbol: string;
}

export interface GetOptionChainQuery {
  feed?: AssetsFeedType;
  limit?: number;
  updated_since?: string; // ISO 8601: YYYY-MM-DDTHH:mm:ssZ
  page_token?: string;
  strike_price_gte?: number;
  strike_price_lte?: number;
  expiration_date?: string; // YYYY-MM-DD
  expiration_date_gte?: string;
  expiration_date_lte?: string;
  root_symbol?: string;
}

export interface GetOptionSnapshotQuery {
  symbols: string; // comma-separated contract symbols (max 100)
  feed?: AssetsFeedType;
  updated_since?: string; // RFC-3339 (e.g., '2023-04-06T12:00:00Z')
  limit?: number; // max snapshots per page, default 100
  page_token?: string;
}

export class AssetsService {
  private alpacaClient = AlpacaBrokerClient.getInstance();

  public async getAssets(
    status: AssetStatus,
    asset_class: AssetClass,
  ): Promise<Asset[]> {
    const response: AxiosResponse<Asset[]> = await this.alpacaClient[
      "alpaca"
    ].getAssets({
      status: status,
      asset_class: asset_class,
    });
    return response.data;
  }

  public async getAsset(symbol: string): Promise<Asset> {
    const response: AxiosResponse<Asset> =
      await this.alpacaClient["alpaca"].getAsset(symbol);
    return response.data;
  }

  public async getOptionContract(
    getOptionContractQuery: GetOptionContractQuery,
  ): Promise<OptionContract> {
    const credentials = this.alpacaClient.getCredentials();
    const baseURL = "https://paper-api.alpaca.markets";

    const queryParams = new URLSearchParams();
    _.mapKeys(getOptionContractQuery, (value: string, key: string) => {
      if (key) queryParams.append(key, value);
    });

    const response: AxiosResponse<OptionContract> = await axios.get(
      `${baseURL}/v2/options/contracts?${queryParams.toString()}`,
      {
        headers: {
          "APCA-API-KEY-ID": credentials.keyId,
          "APCA-API-SECRET-KEY": credentials.secretKey,
        },
      },
    );
    return response.data;
  }

  public async getOptionChain(
    getOptionChainPathParams: GetOptionChainPathParams,
    getOptionChainQuery: GetOptionChainQuery,
  ): Promise<OptionChain> {
    const credentials = this.alpacaClient.getCredentials();
    const baseURL = "https://paper-api.alpaca.markets";

    const { underlying_symbol } = getOptionChainPathParams;
    const { expiration_date } = getOptionChainQuery;
    const response: AxiosResponse<OptionChain> = await this.alpacaClient[
      "alpaca"
    ].getOptionChain(underlying_symbol, {
      expiration_date: expiration_date,
    });
    return response.data;
  }

  public async getOptionSnapshots(
    getOptionSnapshotQuery: GetOptionSnapshotQuery,
  ): Promise<OptionSnapshot> {
    const { symbols } = getOptionSnapshotQuery;
    const symbolArray = symbols.split(",");
    const response: AxiosResponse<OptionSnapshot> =
      await this.alpacaClient["alpaca"].getOptionSnapshots(symbolArray);
    return response.data;
  }
}
