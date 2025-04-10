import { Route, Controller, Post, Get, Body, Query, Path, Tags } from "tsoa";
import { MarketClock } from "./clocksModel";
import { ClocksService } from "./clocksService";

@Route("clock")
@Tags("Market Clock")
export class ClocksController extends Controller {
  @Get()
  public async getClock(): Promise<MarketClock> {
    return new ClocksService().getClock();
  }
}
