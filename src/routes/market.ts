import * as express from 'express';
import { Router, Request, Response } from 'express';
import axios from "axios";
import cors from "cors";
import { AlpacaClient } from "../alpacaClient"; 

export const router = Router();
router.use(cors());
router.use(express.json());

let alpacaClient: AlpacaClient;




(async () => {
    try {
        alpacaClient = new AlpacaClient(true);
        console.log("Client initialized");
    } catch (error) {
        console.error("Wasn't able to initialize the client:", error);
        process.exit(1); 
    }
})();



router.get("/barsHistorical", async (req: Request, res: Response) => {
    try {
        const { symbol, timeframe, start, end, limit, adjustment, asof, feed, currency, sort } = req.query;

        if (!symbol || !timeframe || !start || !end || !limit) {
            return res.status(400).json({ error: "Missing required bars parameters" });
        }

        if (!alpacaClient) {
            return res.status(500).json({ error: "Alpaca Client not initialized" });
        }

        const order = await alpacaClient.barDataHistorical({
            symbol: symbol as string,
            timeframe: timeframe as string,
            start: start as string,
            end: end as string,
            limit: parseInt(limit as string, 10),
            adjustment: adjustment as "raw" | "split" | "dividend" | "all" || "raw",
            asof: asof as string || undefined,
            feed: feed as "sip" | "iex" | "otc" | "boats" || "sip",
            currency: currency as "USD" || "USD",
            sort: sort as "asc" | "desc" || "asc"
        });

        console.log("Bar data grabbed successfully:", order);
        res.status(200).json(order);
    } catch (error: any) {
        console.error("Error grabbing bar data:", error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: "Failed to grab bar data",
            details: error.response?.data || error.message,
        });
    }
});


router.get("/tickerLogo", async (req: Request, res: Response) => {
    try {
        const { symbol, placeholder = true} = req.query;

        if (!symbol) {
            return res.status(400).json({ error: "Missing required bars parameters" });
        }

        if (!alpacaClient) {
            return res.status(500).json({ error: "Alpaca Client not initialized" });
        }

        
        const data = await alpacaClient.getTickerLogo(symbol as string);
       

        console.log("Logo grabbed successfully", data);
        res.status(200).json(data);
    } catch (error: any) {
        console.error("Error grabbing the logo", error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: "Failed to grab logo",
            details: error.response?.data || error.message,
        });
    }
});



export default router;