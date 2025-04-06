import express, { json } from "express";
import cors from "cors";
import "reflect-metadata";
import { router as traderRoutes } from "./routes/trader";
import { router as marketRoutes } from "./routes/market";
import { router as assetsRoutes } from "./routes/assets";
import { router as clockRoutes } from "./routes/clock";
import { router as authenticationRoutes } from "./routes/authentication";
import swaggerUi from "swagger-ui-express";
import swaggerDocument from "../build/swagger.json";
import { RegisterRoutes } from "../build/routes";

export const app = express();
const port = 3001;

app.use(cors());
app.use(json());

app.use("/trader", traderRoutes);
app.use("/market", marketRoutes);
app.use("/assets", assetsRoutes); // wont be using this because its for single traders, not broker controlled traders
app.use("/clock", clockRoutes);
app.use("/auth", authenticationRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

RegisterRoutes(app);
