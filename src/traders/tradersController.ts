import {
  Route,
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Query,
  Path,
  Tags,
} from "tsoa";
import {
  TraderOrder,
  TraderPosition,
  TraderPositions,
  TraderPortfolioHistory,
} from "./tradersModel";
import {
  TradersService,
  GetAllOrdersStatus,
  GetAllOrdersDirection,
  ExerciseAnOptionsRequestBody,
  CreateOrderPathParams,
  CreateOrderRequestBody,
  GetAllOrdersQueryParams,
  GetAllOrdersPathParams,
  GetOrderPathParams,
  CancelAllOrdersMessage,
  CancelAllOrderPathParams,
  CancelOrderMessage,
  CancelOrderPathParams,
  ListOpenPositionsPathParams,
  GetAnOpenPositionPathParams,
  CloseAllOpenPositionsPathParams,
  CloseAllOpenPositionsQueryParams,
  CloseAllOpenPositionsMessage,
  CloseAnOpenPositionPathParams,
  CloseAnOpenPositionMessage,
  ExerciseAnOptionsPositionPathParams,
  FetchAllAccountsPositionsQueryParams,
  EstimateAnOrderPathParams,
  EstimateAnOrderRequestBody,
  PnlReset,
  IntraDayReporting,
  GetAccountPortfolioHistoryPathParams,
  GetAccountPortfolioHistoryQueryParams,
} from "./tradersService";

@Route("trader")
@Tags("Trader")
export class TradersController extends Controller {
  @Post("{account_id}/orders")
  public async createOrder(
    @Path() account_id: string,
    @Body() createOrderRequestBody: CreateOrderRequestBody,
  ): Promise<TraderOrder> {
    const createOrderPathParams: CreateOrderPathParams = {
      account_id,
    };
    return new TradersService().createOrder(
      createOrderPathParams,
      createOrderRequestBody,
    );
  }

  @Get("{account_id}/orders")
  public async getAllOrders(
    @Path() account_id: string,
    @Query() status: GetAllOrdersStatus,
    @Query() limit: number,
    @Query() after: Date,
    @Query() until: Date,
    @Query() direction: GetAllOrdersDirection,
    @Query() nested: boolean,
    @Query() symbols: string,
    @Query() qty_above: string,
    @Query() qty_below: string,
    @Query() substag: string,
  ): Promise<TraderOrder[]> {
    const getAllOrdersPathParams: GetAllOrdersPathParams = {
      account_id,
    };
    const getAllOrdersQueryParams: GetAllOrdersQueryParams = {
      status,
      limit,
      after,
      until,
      direction,
      nested,
      symbols,
      qty_above,
      qty_below,
      substag,
    };
    return new TradersService().getAllOrders(
      getAllOrdersPathParams,
      getAllOrdersQueryParams,
    );
  }

  @Get("/{account_id}/orders/{order_id}")
  public async getOrder(
    @Path() account_id: string,
    @Path() order_id: string,
  ): Promise<TraderOrder> {
    const getOrderPathParams: GetOrderPathParams = {
      account_id,
      order_id,
    };
    return new TradersService().getOrder(getOrderPathParams);
  }

  @Delete("{account_id}/orders")
  public async cancelAllOrders(
    @Path() account_id: string,
  ): Promise<CancelAllOrdersMessage> {
    const cancelAllOrderPathParams: CancelAllOrderPathParams = {
      account_id,
    };
    return new TradersService().cancelAllOrders(cancelAllOrderPathParams);
  }

  @Delete("{account_id}/orders/{order_id}")
  public async cancelOrder(
    @Path() account_id: string,
    @Path() order_id: string,
  ): Promise<CancelOrderMessage> {
    const cancelOrderPathParams: CancelOrderPathParams = {
      account_id,
      order_id,
    };
    return new TradersService().cancelOrder(cancelOrderPathParams);
  }

  @Get("{account_id}/positions")
  public async listOpenPositions(
    @Path() account_id: string,
  ): Promise<TraderPosition[]> {
    const listOpenPositionsPathParams: ListOpenPositionsPathParams = {
      account_id,
    };
    return new TradersService().listOpenPositions(listOpenPositionsPathParams);
  }

  @Get("{account_id}/positions/{symbol_or_asset_id}")
  public async getAnOpenPosition(
    @Path() account_id: string,
    @Path() symbol_or_asset_id: string,
  ): Promise<TraderPosition> {
    const getAnOpenPositionPathParams: GetAnOpenPositionPathParams = {
      account_id,
      symbol_or_asset_id,
    };
    return new TradersService().getAnOpenPosition(getAnOpenPositionPathParams);
  }

  @Delete("{account_id}/positions")
  public async closeAllOpenPositions(
    @Path() account_id: string,
    @Query() cancel_orders: boolean,
  ): Promise<CloseAllOpenPositionsMessage> {
    const closeAllOpenPositionsPathParams: CloseAllOpenPositionsPathParams = {
      account_id,
    };
    const closeAllOpenPositionsQueryParams: CloseAllOpenPositionsQueryParams = {
      cancel_orders,
    };
    return new TradersService().closeAllOpenPositions(
      closeAllOpenPositionsPathParams,
      closeAllOpenPositionsQueryParams,
    );
  }

  @Delete("{account_id}/positions/{symbol_or_asset_id}")
  public async closeAnOpenPosition(
    @Path() account_id: string,
    @Path() symbol_or_asset_id: string,
  ): Promise<CloseAnOpenPositionMessage> {
    const closeAnOpenPositionPathParams: CloseAnOpenPositionPathParams = {
      account_id,
      symbol_or_asset_id,
    };
    return new TradersService().closeAnOpenPosition(
      closeAnOpenPositionPathParams,
    );
  }

  @Post("{account_id}/positions/{symbol_or_contract_id}")
  public async exerciseAnOptionsPosition(
    @Path() account_id: string,
    @Path() symbol_or_contract_id: string,
    @Body() exerciseAnOptionsRequestBody: ExerciseAnOptionsRequestBody,
  ): Promise<null> {
    const exerciseAnOptionsPositionPathParams: ExerciseAnOptionsPositionPathParams =
      {
        account_id,
        symbol_or_contract_id,
      };
    return new TradersService().exerciseAnOptionsPosition(
      exerciseAnOptionsPositionPathParams,
      exerciseAnOptionsRequestBody,
    );
  }

  @Post("{account_id}/orders/estimate")
  public async estimateAnOrder(
    @Path() account_id: string,
    @Body() estimateAnOrderRequestBody: EstimateAnOrderRequestBody,
  ): Promise<TraderOrder> {
    const estimateAnOrderPathParams: EstimateAnOrderPathParams = {
      account_id,
    };
    return new TradersService().estimateAnOrder(
      estimateAnOrderPathParams,
      estimateAnOrderRequestBody,
    );
  }

  @Get("/positions/bulk")
  public async fetchAllAccountsPositions(
    @Query() page: number,
  ): Promise<TraderPositions> {
    const fetchAllAccountsPositionsQueryParams: FetchAllAccountsPositionsQueryParams =
      {
        page,
      };
    return new TradersService().fetchAllAccountsPositions(
      fetchAllAccountsPositionsQueryParams,
    );
  }

  @Get("{account_id}/portfolio/history")
  public async getAccountPortfolioHistory(
    @Path() account_id: string,
    @Query() period: string,
    @Query() timeframe: string,
    @Query() intraday_reporting: IntraDayReporting,
    @Query() start: Date,
    @Query() pnl_reset: PnlReset,
    @Query() end: Date,
    @Query() date_end: Date,
    @Query() extended_hours: string,
    @Query() cashflow_types: string,
  ): Promise<TraderPortfolioHistory> {
    const getAccountPortfolioHistoryPathParams: GetAccountPortfolioHistoryPathParams =
      {
        account_id,
      };
    const getAccountPortfolioHistoryQueryParams: GetAccountPortfolioHistoryQueryParams =
      {
        period,
        timeframe,
        intraday_reporting,
        start,
        pnl_reset,
        end,
        date_end,
        extended_hours,
        cashflow_types,
      };
    return new TradersService().getAccountPortfolioHistory(
      getAccountPortfolioHistoryPathParams,
      getAccountPortfolioHistoryQueryParams,
    );
  }
}
