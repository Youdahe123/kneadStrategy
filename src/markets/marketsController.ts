import { Route, Controller, Post, Get, Body, Query, Path, Tags } from "tsoa";
import { MarketAuctions } from "./marketsModel";
import {
  GetMarketAuctionsPathParams,
  GetMarketAuctionsQuery,
  MarketsService,
  AuctionsSortType,
} from "./marketsService";

@Route("market")
@Tags("Market")
export class MarketsController extends Controller {
  @Get("/{symbol}/auctions")
  public async getMarketAuctions(
    @Path() symbol: string,
    @Query() start?: string,
    @Query() end?: string,
    @Query() limit?: number,
    @Query() feed?: string,
    @Query() currency?: string,
    @Query() page_token?: string,
    @Query() sort?: AuctionsSortType,
  ): Promise<MarketAuctions> {
    const getMarketAuctionsPathParams: GetMarketAuctionsPathParams = {
      symbol,
    };

    const getMarketAuctionsQuery: GetMarketAuctionsQuery = {
      start,
      end,
      limit,
      feed,
      currency,
      page_token,
      sort,
    };
    return new MarketsService().getMarketAuctions(
      getMarketAuctionsPathParams,
      getMarketAuctionsQuery,
    );
  }
}
