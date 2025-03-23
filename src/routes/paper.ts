import * as express from 'express';
import { Router, Request, Response } from 'express';
import cors from "cors";
import { AlpacaTraderClient } from "../alpacaTraderClient"; 

export const router = Router();
router.use(cors());
router.use(express.json());

const alpacaClient = AlpacaTraderClient.getInstance();

router.post("/orders", async (req: Request, res: Response) => {
    try {
        const { symbol, qty, side, type, time_in_force, limit_price, stop_price } = req.body;

        if (!symbol || !qty || !side || !type || !time_in_force) {
            return res.status(400).json({ error: "Missing required order parameters" });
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
            limit_price,
            stop_price
        });

        res.status(200).json(order);
    } catch (error: any) {
        console.error("Error creating order:", error.message);
        
        if (error.message.includes("should not include") || 
            error.message.includes("require") ||
            error.message.includes("missing")) {
            return res.status(400).json({
                error: "Invalid order parameters",
                details: error.message
            });
        }

        res.status(error.response?.status || 500).json({
            error: "Failed to create order",
            details: error.response?.data || error.message,
        });
    }
});

router.get("/orders", async (req: Request, res: Response) => {
    try {
        if (!alpacaClient) {
            return res.status(500).json({ error: "Alpaca Client not initialized" });
        }

        const orders = await alpacaClient['alpaca'].getOrders();
        res.status(200).json(orders);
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
        if (!alpacaClient) {
            return res.status(500).json({ error: "Alpaca Client not initialized" });
        }

        await alpacaClient['alpaca'].cancelAllOrders();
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
        if (!alpacaClient) {
            return res.status(500).json({ error: "Alpaca Client not initialized" });
        }

        const orderId = req.params.id;
        const order = await alpacaClient['alpaca'].getOrder(orderId);
        res.status(200).json(order);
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
        if (!alpacaClient) {
            return res.status(500).json({ error: "Alpaca Client not initialized" });
        }

        const orderId = req.params.id;
        const updateData = req.body;
        
        if (!updateData) {
            return res.status(400).json({ error: "Missing update data" });
        }

        const updatedOrder = await alpacaClient['alpaca'].replaceOrder(orderId, updateData);
        res.status(200).json(updatedOrder);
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
        if (!alpacaClient) {
            return res.status(500).json({ error: "Alpaca Client not initialized" });
        }

        const orderId = req.params.id;
        await alpacaClient['alpaca'].cancelOrder(orderId);
        res.status(200).json({ message: "Order cancelled successfully" });
    } catch (error: any) {
        console.error("Error cancelling order:", error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: "Failed to cancel order",
            details: error.response?.data || error.message,
        });
    }
});

export default router;