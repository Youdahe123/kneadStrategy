import { MarketClock } from "./clocksModel";
import axios, { AxiosResponse } from "axios";
import { AlpacaBrokerClient } from "../alpacaBrokerClient";

export class ClocksService {
  private alpacaClient = AlpacaBrokerClient.getInstance();

  public async getClock(): Promise<MarketClock> {
    const { keyId, secretKey } = this.alpacaClient.getCredentials();

    const response: AxiosResponse<MarketClock> = await axios.get(
      "https://broker-api.sandbox.alpaca.markets/v1/clock",
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString("base64")}`,
        },
      },
    );

    console.log("Market Clock:", response.data);
    return response.data;
  }
}
