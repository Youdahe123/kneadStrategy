import Alpaca from "@alpacahq/alpaca-trade-api";
import fs from "fs";
import dotenv from "dotenv";
export class AlpacaClient {


    private keyId: string;
    private secretKey: string;
    private alpaca: Alpaca;



    constructor() {
        const keyIdPath = process.env.ALPACA_API_KEY_BROKER_FILE || "/run/secrets/alpaca_api_key_broker";
        const secretKeyPath = process.env.ALPACA_SECRET_KEY_BROKER_FILE || "/run/secrets/alpaca_secret_key_broker";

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



    public getCredentials(): { keyId: string; secretKey: string } {
        return { keyId: this.keyId, secretKey: this.secretKey };
    }
}