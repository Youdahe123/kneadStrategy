import * as express from 'express';
import { Router, Request, Response } from 'express';
import axios from "axios";
import { AlpacaBrokerClient } from "../alpacaBrokerClient";

export const router = Router();
const alpacaClient = AlpacaBrokerClient.getInstance();

router.get("/", async (req: Request, res: Response) => {
    try {
        const { keyId, secretKey } = alpacaClient.getCredentials();
        
        const response = await axios.get("https://broker-api.sandbox.alpaca.markets/v1/clock", {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString("base64")}`,
            },
        });

        console.log("Market Clock:", response.data);
        res.status(200).json(response.data);
    } catch (error: any) {
        console.error("Couldn't fetch market clock:", error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: "Couldn't retrieve market clock from Alpaca",
            details: error.response?.data || error.message,
        });
    }
});
