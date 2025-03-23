import Alpaca from "@alpacahq/alpaca-trade-api";
import fs from "fs";
import axios from "axios";

export class AlpacaTraderClient {
    private static instance: AlpacaTraderClient;
    private keyId: string;
    private secretKey: string;
    private alpaca: Alpaca;

    private constructor() {
        const keyIdPath = process.env.ALPACA_API_KEY_TRADER_FILE || "/run/secrets/alpaca_api_key_trader";
        const secretKeyPath = process.env.ALPACA_SECRET_KEY_TRADER_FILE || "/run/secrets/alpaca_secret_key_trader";

        if (!fs.existsSync(keyIdPath) || !fs.existsSync(secretKeyPath)) {
            throw new Error("Alpaca Trader API keys are missing in Docker secrets!");
        }

        this.keyId = fs.readFileSync(keyIdPath, "utf-8").trim();
        this.secretKey = fs.readFileSync(secretKeyPath, "utf-8").trim();

        this.alpaca = new Alpaca({
            keyId: this.keyId,
            secretKey: this.secretKey,
            paper: true, // Change to false for live trading
        });
    }

    public static getInstance(): AlpacaTraderClient {
        if (!AlpacaTraderClient.instance) {
            AlpacaTraderClient.instance = new AlpacaTraderClient();
        }
        return AlpacaTraderClient.instance;
    }

    public async createOrder(order: {
        symbol: string;
        qty: number;
        side: "buy" | "sell";
        type: "market" | "limit" | "stop" | "stop_limit";
        time_in_force: "day" | "gtc" | "opg" | "cls" | "ioc" | "fok";
        limit_price?: number;
        stop_price?: number;
    }) {
        try {
            // based on what type of order it is were gonna switch what parameters are required
            switch (order.type) {
                case "market":
                    if (order.limit_price || order.stop_price) {
                        throw new Error("Market orders should not include limit_price or stop_price");
                    }
                    break;
                case "limit":
                    if (!order.limit_price) {
                        throw new Error("Limit orders require limit_price");
                    }
                    if (order.stop_price) {
                        throw new Error("Limit orders should not include stop_price");
                    }
                    break;
                case "stop":
                    if (!order.stop_price) {
                        throw new Error("Stop orders require stop_price");
                    }
                    if (order.limit_price) {
                        throw new Error("Stop orders should not include limit_price");
                    }
                    break;
                case "stop_limit":
                    if (!order.limit_price || !order.stop_price) {
                        throw new Error("Stop limit orders require both limit_price and stop_price");
                    }
                    break;
            }

            const response = await this.alpaca.createOrder(order);
            return response;
        } catch (error: any) {
            console.error("Alpaca API Error:", JSON.stringify(error.response?.data ?? error.message, null, 2));
            throw new Error(
                error.response?.data
                    ? JSON.stringify(error.response.data, null, 2)
                    : error.message
            );
        }
    }

    public async barDataHistorical({
        symbol,
        timeframe = "1Day",
        start = new Date().toISOString().split("T")[0], 
        end = new Date().toISOString().split("T")[0], 
        limit = 100,
        adjustment = "raw",
        asof = new Date().toISOString().split("T")[0], 
        sort = "asc",
        feed = "sip",
        currency = "USD",
    }: {
        symbol: string;
        timeframe?: string;
        start?: string;
        end?: string;
        limit?: number;
        adjustment?: "raw" | "split" | "dividend" | "all";
        asof?: string; 
        sort?: "asc" | "desc";
        feed?: "sip" | "iex" | "otc" | "boats";
        currency?: "USD";
    }) {
        try {
            const bars = this.alpaca.getBarsV2(symbol, {
                timeframe,
                start,
                end,
                limit,
                adjustment,
                asof,
                sort,
                feed,
                currency,
            });
    
            const barData = [];
            for await (let bar of bars) {
                barData.push(bar);
            }
    
            return barData;
        } catch (error: any) {
            console.error("Alpaca API Error:", JSON.stringify(error.response?.data ?? error.message, null, 2));
            throw new Error(
                error.response?.data
                    ? JSON.stringify(error.response.data, null, 2)
                    : error.message
            );
        }
    }

    public async getTickerLogo(symbol: string): Promise<any> {
        try {
            const endpoint = `https://data.alpaca.markets/v1beta1/logos/${symbol}`;
            const { data } = await axios.get(endpoint, {
                headers: {
                    "APCA-API-KEY-ID": this.keyId,
                    "APCA-API-SECRET-KEY": this.secretKey,
                },
            });
            return data;
        } catch (error: any) {
            console.error("Alpaca getTickerLogo Error:", error.response?.data || error.message);
            throw new Error(error.response?.data || error.message);
        }
    }

    public getCredentials(): { keyId: string; secretKey: string } {
        return { keyId: this.keyId, secretKey: this.secretKey };
    }
} 