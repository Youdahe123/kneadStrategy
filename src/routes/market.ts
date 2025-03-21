import express from "express";
import { AlpacaTraderClient } from "../alpacaTraderClient";
import axios from "axios";

const router = express.Router();
const alpacaClient = AlpacaTraderClient.getInstance();

router.get("/auctions", async (req, res) => {
    try {
        const { symbol, start, end, limit, feed } = req.query;
        const credentials = alpacaClient.getCredentials();
        
        const response = await axios.get(`https://data.alpaca.markets/v2/stocks/${symbol}/auctions`, {
            params: {
                start,
                end,
                limit,
                feed
            },
            headers: {
                "APCA-API-KEY-ID": credentials.keyId,
                "APCA-API-SECRET-KEY": credentials.secretKey
            }
        });
        
        res.json(response.data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/bars", async (req, res) => {
    try {
        const { symbol, timeframe, start, end, limit, adjustment, asof, sort, feed, currency } = req.query;
        const bars = await alpacaClient.barDataHistorical({
            symbol: symbol as string,
            timeframe: timeframe as string,
            start: start as string,
            end: end as string,
            limit: limit ? parseInt(limit as string) : undefined,
            adjustment: adjustment as "raw" | "split" | "dividend" | "all",
            asof: asof as string,
            sort: sort as "asc" | "desc",
            feed: feed as "sip" | "iex" | "otc" | "boats",
            currency: currency as "USD"
        });
        res.json(bars);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/bars/latest", async (req, res) => {
    try {
        const { symbol, timeframe, adjustment, feed, currency } = req.query;
        const credentials = alpacaClient.getCredentials();
        
        const response = await axios.get(`https://data.alpaca.markets/v2/stocks/${symbol}/bars/latest`, {
            params: {
                timeframe,
                adjustment,
                feed,
                currency
            },
            headers: {
                "APCA-API-KEY-ID": credentials.keyId,
                "APCA-API-SECRET-KEY": credentials.secretKey
            }
        });
        
        res.json(response.data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/conditions", async (req, res) => {
    try {
        const credentials = alpacaClient.getCredentials();
        
        const response = await axios.get("https://data.alpaca.markets/v2/stocks/conditions", {
            headers: {
                "APCA-API-KEY-ID": credentials.keyId,
                "APCA-API-SECRET-KEY": credentials.secretKey
            }
        });
        
        res.json(response.data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/exchanges", async (req, res) => {
    try {
        const credentials = alpacaClient.getCredentials();
        
        const response = await axios.get("https://data.alpaca.markets/v2/stocks/exchanges", {
            headers: {
                "APCA-API-KEY-ID": credentials.keyId,
                "APCA-API-SECRET-KEY": credentials.secretKey
            }
        });
        
        res.json(response.data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/quotes", async (req, res) => {
    try {
        const { symbol, start, end, limit, feed } = req.query;
        const credentials = alpacaClient.getCredentials();
        
        const response = await axios.get(`https://data.alpaca.markets/v2/stocks/${symbol}/quotes`, {
            params: {
                start,
                end,
                limit,
                feed
            },
            headers: {
                "APCA-API-KEY-ID": credentials.keyId,
                "APCA-API-SECRET-KEY": credentials.secretKey
            }
        });
        
        res.json(response.data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/quotes/latest", async (req, res) => {
    try {
        const { symbol, feed } = req.query;
        const credentials = alpacaClient.getCredentials();
        
        const response = await axios.get(`https://data.alpaca.markets/v2/stocks/${symbol}/quotes/latest`, {
            params: { feed },
            headers: {
                "APCA-API-KEY-ID": credentials.keyId,
                "APCA-API-SECRET-KEY": credentials.secretKey
            }
        });
        
        res.json(response.data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/snapshots", async (req, res) => {
    try {
        const { symbols } = req.query;
        const credentials = alpacaClient.getCredentials();
        
        const response = await axios.get("https://data.alpaca.markets/v2/stocks/snapshots", {
            params: { symbols },
            headers: {
                "APCA-API-KEY-ID": credentials.keyId,
                "APCA-API-SECRET-KEY": credentials.secretKey
            }
        });
        
        res.json(response.data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/trades", async (req, res) => {
    try {
        const { symbol, start, end, limit, feed } = req.query;
        const credentials = alpacaClient.getCredentials();
        
        const response = await axios.get(`https://data.alpaca.markets/v2/stocks/${symbol}/trades`, {
            params: {
                start,
                end,
                limit,
                feed
            },
            headers: {
                "APCA-API-KEY-ID": credentials.keyId,
                "APCA-API-SECRET-KEY": credentials.secretKey
            }
        });
        
        res.json(response.data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/trades/latest", async (req, res) => {
    try {
        const { symbol, feed } = req.query;
        const credentials = alpacaClient.getCredentials();
        
        const response = await axios.get(`https://data.alpaca.markets/v2/stocks/${symbol}/trades/latest`, {
            params: { feed },
            headers: {
                "APCA-API-KEY-ID": credentials.keyId,
                "APCA-API-SECRET-KEY": credentials.secretKey
            }
        });
        
        res.json(response.data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

export { router };