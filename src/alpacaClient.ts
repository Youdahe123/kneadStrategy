import Alpaca from "@alpacahq/alpaca-trade-api";
import fs from "fs";

export class AlpacaClient {
    private alpaca: Alpaca;

    constructor() {
        const keyIdPath = "/run/secrets/alpaca_api_key_broker";
        const secretKeyPath = "/run/secrets/alpaca_secret_key_broker";

        if (!fs.existsSync(keyIdPath) || !fs.existsSync(secretKeyPath)) {
            throw new Error("Alpaca API keys are missing in Docker secrets!");
        }

        const keyId = fs.readFileSync(keyIdPath, "utf-8").trim();
        const secretKey = fs.readFileSync(secretKeyPath, "utf-8").trim();

        this.alpaca = new Alpaca({
            keyId,
            secretKey,
            paper: true, // Change to false for live trading
        });
    }
}
