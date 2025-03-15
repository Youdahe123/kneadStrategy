import * as express from 'express';
import { Router, Request, Response } from 'express';
import axios from "axios";
import cors from "cors";
import { AlpacaClient } from "../alpacaClient"; 

export const router = Router();
router.use(cors());
router.use(express.json());

let alpacaClient: AlpacaClient;

const ALPACA_API_URL = "https://broker-api.sandbox.alpaca.markets/v1/accounts";
const DETAILS_URL = "https://paper-api.alpaca.markets/v2/account";


(async () => {
    try {
        alpacaClient = new AlpacaClient();
        console.log("Client initialized");
    } catch (error) {
        console.error("Wasn't able to initialize the client:", error);
        process.exit(1); 
    }
})();


router.post("/createAccount", async (req: Request, res: Response) => {
    try {
        const { contact, identity, agreements } = req.body;

        if (!contact || !identity || !agreements) {
            return res.status(400).json({ error: "Missing some necessary fields" });
        }

        const { keyId, secretKey } = alpacaClient.getCredentials();

        const response = await axios.post(ALPACA_API_URL, req.body, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString("base64")}`,
            },
        });

        console.log("Account created: ", response.data);
        res.status(200).json(response.data);
    } catch (error: any) {
        console.error("Couldn't create account: ", error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: "Couldn't send account info to Alpaca",
            details: error.response?.data || error.message,
        });
    }
});


router.post("/closeAccount", async (req: Request, res: Response) => {
    try {
        const {account_id} = req.body;

        if (!account_id) {
            return res.status(400).json({ error: "Missing some necessary fields" });
        }

        const CLOSE_ACCOUNT: string = `https://broker-api.sandbox.alpaca.markets/v1/accounts/${account_id}/actions/close`;

        const { keyId, secretKey } = alpacaClient.getCredentials();

        const response = await axios.post(CLOSE_ACCOUNT, {}, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString("base64")}`,
            },
        });

        console.log("Account closed: ", response.data);
        res.status(200).json(response.data);
    } catch (error: any) {
        console.error("Error: ", error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: "Couldn't close account",
            details: error.response?.data || error.message,
        });
    }
});

router.get("/details", async (req: Request, res: Response) => {
    try {
        
        const { keyId, secretKey } = alpacaClient.getCredentials();
        const response = await axios.get(DETAILS_URL, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString("base64")}`,
            },
        });

        console.log("Account Details:", response.data);
        res.status(200).json(response.data);
    } catch (error: any) {
        console.error("Couldn't fetch account details:", error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: "Couldn't retrieve account details from Alpaca",
            details: error.response?.data || error.message,
        });
    }
});

