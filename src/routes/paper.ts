import * as express from 'express';
import { Router, Request, Response } from 'express';
import axios from "axios";
import cors from "cors";
import { AlpacaClient } from "../alpacaClient"; 

export const router = Router();
router.use(cors());
router.use(express.json());

let alpacaClient: AlpacaClient;

const ALPACA_API_URL = "https://paper-api.alpaca.markets/v2/orders";


(async () => {
    try {
        alpacaClient = new AlpacaClient(true);
        console.log("Client initialized");
    } catch (error) {
        console.error("Wasn't able to initialize the client:", error);
        process.exit(1); 
    }
})();
router.post("/placePaper", async (req: Request, res: Response) => {
    try {
        const { symbol, qty, side, type, time_in_force } = req.body;

        if (!symbol || !qty || !side || !type || !time_in_force) {
            return res.status(400).json({ error: "Missing required trade parameters" });
        }

        if (!alpacaClient) {
            return res.status(500).json({ error: "Alpaca Client not initialized" });
        }

        const order = await alpacaClient.createOrder({
            symbol,
            qty,
            side,
            type,
            time_in_force,
        });

        console.log("Trade successfully placed:", order);
        res.status(200).json(order);
    } catch (error: any) {
        console.error("Error placing trade:", error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: "Failed to place trade",
            details: error.response?.data || error.message,
        });
    }
});

export default router;