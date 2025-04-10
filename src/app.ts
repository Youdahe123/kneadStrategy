import express, { json } from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import swaggerDocument from "../build/swagger.json";
import { RegisterRoutes } from "../build/routes";

export const app = express();
const port = 3001;

app.use(cors());
app.use(json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

RegisterRoutes(app);
