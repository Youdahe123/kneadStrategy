import * as express from "express";
import { Router, Request, Response } from "express";
import cors from "cors";
import { AlpacaBrokerClient } from "../alpacaBrokerClient";
import axios from 'axios';

export const router = Router();
router.use(cors());
router.use(express.json());

const alpacaClient = AlpacaBrokerClient.getInstance();
const BASE_URL = 'https://broker-api.alpaca.markets/v1';

router.post("/orders", async (req: Request, res: Response) => {
  try {
    const { 
      account_id,  // Required for broker API
      symbol, 
      qty, 
      side, 
      type, 
      time_in_force, 
      limit_price, 
      stop_price 
    } = req.body;

    if (!account_id || !symbol || !qty || !side || !type || !time_in_force) {
      return res.status(400).json({ error: "Missing required order parameters" });
    }

    if (!alpacaClient) {
      return res.status(500).json({ error: "Alpaca Client not initialized" });
    }

    const { keyId, secretKey } = alpacaClient.getCredentials();
    
    const response = await axios.post(
      `${BASE_URL}/trading/accounts/${account_id}/orders`,
      {
        symbol,
        qty,
        side,
        type,
        time_in_force,
        limit_price,
        stop_price,
        client_order_id: `${account_id}-${Date.now()}`
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString('base64')}`
        }
      }
    );

    res.status(200).json(response.data);
  } catch (error: any) {
    console.error("Error creating order:", error.message);
    
    // Handle validation errors
    if (error.message.includes("should not include") || 
      error.message.includes("require") ||
      error.message.includes("missing")) {
      return res.status(400).json({
        error: "Invalid order parameters",
        details: error.message
      });
    }

    // Handle other errors
    res.status(error.response?.status || 500).json({
      error: "Failed to create order",
      details: error.response?.data || error.message,
    });
  }
});

router.get("/orders", async (req: Request, res: Response) => {
  try {
    const { account_id, status, limit, after, until, direction, nested, symbols } = req.query;

    if (!account_id) {
      return res.status(400).json({ error: "Missing required account_id parameter" });
    }

    if (!alpacaClient) {
      return res.status(500).json({ error: "Alpaca Client not initialized" });
    }

    const { keyId, secretKey } = alpacaClient.getCredentials();

    const response = await axios.get(
      `${BASE_URL}/trading/accounts/${account_id}/orders`,
      {
        params: {
          status,
          limit,
          after,
          until,
          direction,
          nested,
          symbols
        },
        headers: {
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString('base64')}`
        }
      }
    );

    res.status(200).json(response.data);
  } catch (error: any) {
    console.error("Error fetching orders:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: "Failed to fetch orders",
      details: error.response?.data || error.message,
    });
  }
});

router.delete("/orders", async (req: Request, res: Response) => {
  try {
    const { account_id } = req.query;

    if (!account_id) {
      return res.status(400).json({ error: "Missing required account_id parameter" });
    }

    if (!alpacaClient) {
      return res.status(500).json({ error: "Alpaca Client not initialized" });
    }

    const { keyId, secretKey } = alpacaClient.getCredentials();

    await axios.delete(
      `${BASE_URL}/trading/accounts/${account_id}/orders`,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString('base64')}`
        }
      }
    );

    res.status(200).json({ message: "All orders cancelled successfully" });
  } catch (error: any) {
    console.error("Error cancelling all orders:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: "Failed to cancel all orders",
      details: error.response?.data || error.message,
    });
  }
});

router.get("/orders/:id", async (req: Request, res: Response) => {
  try {
    const { account_id } = req.query;
    const orderId = req.params.id;

    if (!account_id) {
      return res.status(400).json({ error: "Missing required account_id parameter" });
    }

    if (!alpacaClient) {
      return res.status(500).json({ error: "Alpaca Client not initialized" });
    }

    const { keyId, secretKey } = alpacaClient.getCredentials();

    const response = await axios.get(
      `${BASE_URL}/trading/accounts/${account_id}/orders/${orderId}`,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString('base64')}`
        }
      }
    );

    res.status(200).json(response.data);
  } catch (error: any) {
    console.error("Error fetching order:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: "Failed to fetch order",
      details: error.response?.data || error.message,
    });
  }
});

router.put("/orders/:id", async (req: Request, res: Response) => {
  try {
    const orderId = req.params.id;
    const { account_id, ...updateData } = req.body;
    
    if (!account_id) {
      return res.status(400).json({ error: "Missing required account_id parameter" });
    }

    if (!updateData) {
      return res.status(400).json({ error: "Missing update data" });
    }

    if (!alpacaClient) {
      return res.status(500).json({ error: "Alpaca Client not initialized" });
    }

    const { keyId, secretKey } = alpacaClient.getCredentials();

    const response = await axios.patch(
      `${BASE_URL}/trading/accounts/${account_id}/orders/${orderId}`,
      updateData,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString('base64')}`
        }
      }
    );

    res.status(200).json(response.data);
  } catch (error: any) {
    console.error("Error replacing order:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: "Failed to replace order",
      details: error.response?.data || error.message,
    });
  }
});

router.delete("/orders/:id", async (req: Request, res: Response) => {
  try {
    const { account_id } = req.query;
    const orderId = req.params.id;

    if (!account_id) {
      return res.status(400).json({ error: "Missing required account_id parameter" });
    }

    if (!alpacaClient) {
      return res.status(500).json({ error: "Alpaca Client not initialized" });
    }

    const { keyId, secretKey } = alpacaClient.getCredentials();

    await axios.delete(
      `${BASE_URL}/trading/accounts/${account_id}/orders/${orderId}`,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString('base64')}`
        }
      }
    );

    res.status(200).json({ message: "Order cancelled successfully" });
  } catch (error: any) {
    console.error("Error cancelling order:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: "Failed to cancel order",
      details: error.response?.data || error.message,
    });
  }
});

// List Open Positions for an Account
router.get("/positions", async (req: Request, res: Response) => {
  try {
    const { account_id } = req.query;

    if (!account_id) {
      return res.status(400).json({ error: "Missing required account_id parameter" });
    }

    const { keyId, secretKey } = alpacaClient.getCredentials();

    const response = await axios.get(
      `${BASE_URL}/trading/accounts/${account_id}/positions`,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString('base64')}`
        }
      }
    );

    res.status(200).json(response.data);
  } catch (error: any) {
    console.error("Error fetching positions:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: "Failed to fetch positions",
      details: error.response?.data || error.message,
    });
  }
});

// Close All Positions for an Account
router.delete("/positions", async (req: Request, res: Response) => {
  try {
    const { account_id } = req.query;

    if (!account_id) {
      return res.status(400).json({ error: "Missing required account_id parameter" });
    }

    const { keyId, secretKey } = alpacaClient.getCredentials();

    await axios.delete(
      `${BASE_URL}/trading/accounts/${account_id}/positions`,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString('base64')}`
        }
      }
    );

    res.status(200).json({ message: "All positions closed successfully" });
  } catch (error: any) {
    console.error("Error closing all positions:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: "Failed to close all positions",
      details: error.response?.data || error.message,
    });
  }
});

// Get an Open Position for account by Symbol or AssetId
router.get("/positions/:symbol", async (req: Request, res: Response) => {
  try {
    const { account_id } = req.query;
    const symbol = req.params.symbol;

    if (!account_id) {
      return res.status(400).json({ error: "Missing required account_id parameter" });
    }

    const { keyId, secretKey } = alpacaClient.getCredentials();

    const response = await axios.get(
      `${BASE_URL}/trading/accounts/${account_id}/positions/${symbol}`,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString('base64')}`
        }
      }
    );

    res.status(200).json(response.data);
  } catch (error: any) {
    console.error("Error fetching position:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: "Failed to fetch position",
      details: error.response?.data || error.message,
    });
  }
});

// Close a Position for an Account
router.delete("/positions/:symbol", async (req: Request, res: Response) => {
  try {
    const { account_id } = req.query;
    const symbol = req.params.symbol;

    if (!account_id) {
      return res.status(400).json({ error: "Missing required account_id parameter" });
    }

    const { keyId, secretKey } = alpacaClient.getCredentials();

    await axios.delete(
      `${BASE_URL}/trading/accounts/${account_id}/positions/${symbol}`,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString('base64')}`
        }
      }
    );

    res.status(200).json({ message: "Position closed successfully" });
  } catch (error: any) {
    console.error("Error closing position:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: "Failed to close position",
      details: error.response?.data || error.message,
    });
  }
});

// Exercise an Options Position (BETA)
router.post("/positions/:symbol/exercise", async (req: Request, res: Response) => {
  try {
    const { account_id } = req.query;
    const symbol = req.params.symbol;
    const { qty } = req.body;

    if (!account_id || !qty) {
      return res.status(400).json({ error: "Missing required parameters" });
    }

    const { keyId, secretKey } = alpacaClient.getCredentials();

    const response = await axios.post(
      `${BASE_URL}/trading/accounts/${account_id}/positions/${symbol}/exercise`,
      { qty },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString('base64')}`
        }
      }
    );

    res.status(200).json(response.data);
  } catch (error: any) {
    console.error("Error exercising options position:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: "Failed to exercise options position",
      details: error.response?.data || error.message,
    });
  }
});

// Estimate an Order
router.post("/orders/estimate", async (req: Request, res: Response) => {
  try {
    const { account_id, ...orderData } = req.body;

    if (!account_id || !orderData) {
      return res.status(400).json({ error: "Missing required parameters" });
    }

    const { keyId, secretKey } = alpacaClient.getCredentials();

    const response = await axios.post(
      `${BASE_URL}/trading/accounts/${account_id}/orders/estimate`,
      orderData,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString('base64')}`
        }
      }
    );

    res.status(200).json(response.data);
  } catch (error: any) {
    console.error("Error estimating order:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: "Failed to estimate order",
      details: error.response?.data || error.message,
    });
  }
});

// Bulk Fetch All Accounts Positions
router.get("/positions/bulk", async (req: Request, res: Response) => {
  try {
    const { account_ids } = req.query;

    if (!account_ids) {
      return res.status(400).json({ error: "Missing required account_ids parameter" });
    }

    const { keyId, secretKey } = alpacaClient.getCredentials();

    const response = await axios.get(
      `${BASE_URL}/trading/accounts/positions`,
      {
        params: { account_ids },
        headers: {
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString('base64')}`
        }
      }
    );

    res.status(200).json(response.data);
  } catch (error: any) {
    console.error("Error fetching bulk positions:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: "Failed to fetch bulk positions",
      details: error.response?.data || error.message,
    });
  }
});

// Get Account Portfolio History
router.get("/portfolio/history", async (req: Request, res: Response) => {
  try {
    const { account_id, period, timeframe, intraday_reporting, start, end } = req.query;

    if (!account_id) {
      return res.status(400).json({ error: "Missing required account_id parameter" });
    }

    const { keyId, secretKey } = alpacaClient.getCredentials();

    const response = await axios.get(
      `${BASE_URL}/trading/accounts/${account_id}/portfolio/history`,
      {
        params: {
          period,
          timeframe,
          intraday_reporting,
          start,
          end
        },
        headers: {
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString('base64')}`
        }
      }
    );

    res.status(200).json(response.data);
  } catch (error: any) {
    console.error("Error fetching portfolio history:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: "Failed to fetch portfolio history",
      details: error.response?.data || error.message,
    });
  }
});

export default router;
