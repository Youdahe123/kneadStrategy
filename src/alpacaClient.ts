import Alpaca from "@alpacahq/alpaca-trade-api";
import fs from "fs";
import dotenv from "dotenv";
export class AlpacaClient {


    private keyId: string;
    private secretKey: string;
    private alpaca: Alpaca;



    constructor(trader: boolean = false) {
        let keyIdPath: string;
        let secretKeyPath: string;
        
        if (trader){
            keyIdPath = process.env.ALPACA_API_KEY_TRADER_FILE || "/run/secrets/alpaca_api_key_trader";
            secretKeyPath = process.env.ALPACA_SECRET_KEY_TRADER_FILE || "/run/secrets/alpaca_secret_key_trader";

        } else {

            keyIdPath = process.env.ALPACA_API_KEY_TRADER_FILE || "/run/secrets/alpaca_api_key_broker";
            secretKeyPath = process.env.ALPACA_SECRET_KEY_BROKER_FILE || "/run/secrets/alpaca_secret_key_broker";
        }

        
        

        if (!fs.existsSync(keyIdPath) || !fs.existsSync(secretKeyPath)) {
            throw new Error("Alpaca API keys are missing in Docker secrets!");
        }

        this.keyId = fs.readFileSync(keyIdPath, "utf-8").trim();
        this.secretKey = fs.readFileSync(secretKeyPath, "utf-8").trim();

        this.alpaca = new Alpaca({
            keyId: this.keyId,
            secretKey: this.secretKey,
            paper: true, // Change to false for live trading
        });
    }

    public async createOrder(order: {
        symbol: string;
        qty: number;
        side: "buy" | "sell";
        type: "market" | "limit" | "stop" | "stop_limit";
        time_in_force: "day" | "gtc" | "opg" | "cls" | "ioc" | "fok";
    }) {
        try {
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
    


    public getCredentials(): { keyId: string; secretKey: string } {
        return { keyId: this.keyId, secretKey: this.secretKey };
    }
}