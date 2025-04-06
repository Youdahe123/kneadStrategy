import { Route, Controller, Post, Get, Body, Query, Path } from "tsoa";
import { MarketClock } from "./clocksModel";
import { ClocksService } from "./clocksService";

@Route("clocks")
export class ClocksController extends Controller {
  @Get()
  public async getClock(): Promise<MarketClock> {
    return new ClocksService().getClock();
  }
}
