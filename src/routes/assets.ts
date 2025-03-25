import * as express from 'express';
import { Router, Request, Response } from 'express';
import cors from "cors";
import { AlpacaTraderClient } from "../alpacaTraderClient";
import axios from 'axios';

export const router = Router();
router.use(cors());
router.use(express.json());

const alpacaClient = AlpacaTraderClient.getInstance();

router.get("/", async (req: Request, res: Response) => {
    try {
        if (!alpacaClient) {
            return res.status(500).json({ error: "Alpaca Client not initialized" });
        }

        const { status, asset_class } = req.query;
        const assets = await alpacaClient['alpaca'].getAssets({
            status: status as string,
            asset_class: asset_class as string
        });

        res.status(200).json(assets);
    } catch (error: any) {
        console.error("Error fetching assets:", error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: "Failed to fetch assets",
            details: error.response?.data || error.message,
        });
    }
});

router.get("/:symbol", async (req: Request, res: Response) => {
    try {
        if (!alpacaClient) {
            return res.status(500).json({ error: "Alpaca Client not initialized" });
        }

        const symbol = req.params.symbol;
        const asset = await alpacaClient['alpaca'].getAsset(symbol);
        res.status(200).json(asset);
    } catch (error: any) {
        console.error("Error fetching asset:", error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: "Failed to fetch asset",
            details: error.response?.data || error.message,
        });
    }
});

router.get("/options/contracts", async (req: Request, res: Response) => {
    try {
        if (!alpacaClient) {
            return res.status(500).json({ error: "Alpaca Client not initialized" });
        }

        const {
            underlying_symbols,
            show_deliverables,
            status,
            expiration_date,
            expiration_date_gte,
            expiration_date_lte,
            root_symbol,
            type,
            style,
            strike_price_gte,
            strike_price_lte,
            page_token,
            limit,
            ppind
        } = req.query;

        const credentials = alpacaClient.getCredentials();
        const baseURL = 'https://paper-api.alpaca.markets';
        
        const queryParams = new URLSearchParams();
        if (underlying_symbols) queryParams.append('underlying_symbols', underlying_symbols as string);
        if (show_deliverables) queryParams.append('show_deliverables', String(show_deliverables === 'true'));
        if (status) queryParams.append('status', status as string);
        if (expiration_date) queryParams.append('expiration_date', expiration_date as string);
        if (expiration_date_gte) queryParams.append('expiration_date_gte', expiration_date_gte as string);
        if (expiration_date_lte) queryParams.append('expiration_date_lte', expiration_date_lte as string);
        if (root_symbol) queryParams.append('root_symbol', root_symbol as string);
        if (type) queryParams.append('type', type as string);
        if (style) queryParams.append('style', style as string);
        if (strike_price_gte) queryParams.append('strike_price_gte', strike_price_gte as string);
        if (strike_price_lte) queryParams.append('strike_price_lte', strike_price_lte as string);
        if (page_token) queryParams.append('page_token', page_token as string);
        if (limit) queryParams.append('limit', limit as string);
        if (ppind) queryParams.append('ppind', String(ppind === 'true'));

        const { data } = await axios.get(`${baseURL}/v2/options/contracts?${queryParams.toString()}`, {
            headers: {
                'APCA-API-KEY-ID': credentials.keyId,
                'APCA-API-SECRET-KEY': credentials.secretKey
            }
        });

        res.status(200).json(data);
    } catch (error: any) {
        console.error("Error fetching option contracts:", error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: "Failed to fetch option contracts",
            details: error.response?.data || error.message,
        });
    }
});

router.get("/options/chain", async (req: Request, res: Response) => {
    try {
        if (!alpacaClient) {
            return res.status(500).json({ error: "Alpaca Client not initialized" });
        }

        const {
            underlying_symbol,
            expiration_date
        } = req.query;

        if (!underlying_symbol) {
            return res.status(400).json({ error: "underlying_symbol is required" });
        }

        const options = await alpacaClient['alpaca'].getOptionChain(
            underlying_symbol as string,
            {
                expiration_date: expiration_date as string
            }
        );

        res.status(200).json(options);
    } catch (error: any) {
        console.error("Error fetching option chain:", error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: "Failed to fetch option chain",
            details: error.response?.data || error.message,
        });
    }
});

router.get("/options/snapshots", async (req: Request, res: Response) => {
    try {
        if (!alpacaClient) {
            return res.status(500).json({ error: "Alpaca Client not initialized" });
        }

        const { symbols } = req.query;
        if (!symbols) {
            return res.status(400).json({ error: "Symbols parameter is required" });
        }

        const symbolArray = (symbols as string).split(',');
        const snapshots = await alpacaClient['alpaca'].getOptionSnapshots(symbolArray);
        res.status(200).json(snapshots);
    } catch (error: any) {
        console.error("Error fetching option snapshots:", error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: "Failed to fetch option snapshots",
            details: error.response?.data || error.message,
        });
    }
});

export default router;


