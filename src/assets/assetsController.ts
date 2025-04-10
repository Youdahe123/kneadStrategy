import { Route, Controller, Post, Get, Body, Query, Path, Tags } from "tsoa";
import {
  Asset,
  AssetStatus,
  AssetClass,
  OptionType,
  OptionStyle,
  OptionContract,
  OptionChain,
  AssetsFeedType,
  OptionSnapshot,
  OptionContractStatus,
} from "./assetsModel";
import {
  AssetsService,
  GetOptionContractQuery,
  GetOptionChainQuery,
  GetOptionChainPathParams,
  GetOptionSnapshotQuery,
} from "./assetsService";

@Route("asset")
@Tags("Asset")
export class AssetsController extends Controller {
  @Get()
  public async getAssets(
    @Query() status: AssetStatus,
    @Query() asset_class: AssetClass,
  ): Promise<Asset[]> {
    return new AssetsService().getAssets(status, asset_class);
  }

  @Get("{symbol}")
  public async getAsset(@Path() symbol: AssetStatus): Promise<Asset> {
    return new AssetsService().getAsset(symbol);
  }

  @Get("/options/chain")
  public async getOptionContract(
    @Query() underlying_symbols?: string[],
    @Query() show_deliverables?: boolean,
    @Query() status?: OptionContractStatus,
    @Query() expiration_date?: Date,
    @Query() expiration_date_gte?: Date,
    @Query() expiration_date_lte?: Date,
    @Query() root_symbol?: string,
    @Query() type?: OptionType,
    @Query() style?: OptionStyle,
    @Query() strike_price_gte?: string,
    @Query() strike_price_lte?: string,
    @Query() page_token?: string,
    @Query() limit?: number,
    @Query() ppind?: boolean,
  ): Promise<OptionContract> {
    const getOptionContractQuery: GetOptionContractQuery = {
      underlying_symbols,
      show_deliverables,
      status,
      expiration_date,
      expiration_date_gte,
      expiration_date_lte,
      root_symbol,
      type,
      style,
      strike_price_gte,
      strike_price_lte,
      page_token,
      limit,
      ppind,
    };
    return new AssetsService().getOptionContract(getOptionContractQuery);
  }

  @Get("/options/chain/{underlying_symbol}")
  public async getOptionChain(
    @Path() underlying_symbol: string,
    @Query() feed?: AssetsFeedType,
    @Query() limit?: number,
    @Query() updated_since?: string, // ISO 8601: YYYY-MM-DDTHH:mm:ssZ
    @Query() page_token?: string,
    @Query() strike_price_gte?: number,
    @Query() strike_price_lte?: number,
    @Query() expiration_date?: string, // YYYY-MM-DD
    @Query() expiration_date_gte?: string,
    @Query() expiration_date_lte?: string,
    @Query() root_symbol?: string,
  ): Promise<OptionChain> {
    const getOptionChainPathParams: GetOptionChainPathParams = {
      underlying_symbol,
    };
    const getOptionChainQuery: GetOptionChainQuery = {
      feed,
      limit,
      updated_since,
      page_token,
      strike_price_gte,
      strike_price_lte,
      expiration_date,
      expiration_date_gte,
      expiration_date_lte,
      root_symbol,
    };
    return new AssetsService().getOptionChain(
      getOptionChainPathParams,
      getOptionChainQuery,
    );
  }

  @Get("/options/snapshots")
  public async getOptionSnapshots(
    @Query() symbols: string,
    @Query() feed?: AssetsFeedType,
    @Query() updated_since?: string,
    @Query() limit?: number,
    @Query() page_token?: string,
  ): Promise<OptionSnapshot> {
    const getOptionSnapshotQuery: GetOptionSnapshotQuery = {
      symbols,
      feed,
      updated_since,
      limit,
      page_token,
    };
    return new AssetsService().getOptionSnapshots(getOptionSnapshotQuery);
  }
}
