import express from "express";
import cors from "cors";
import { router as accountRoutes } from "./routes/account";
import { router as traderRoutes } from "./routes/trader";
import {router as marketRoutes } from "./routes/market";
import {router as assetsRoutes } from "./routes/assets";
import { router as clockRoutes } from "./routes/clock";
import { router as authenticationRoutes } from "./routes/authentication";

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());


app.use("/account", accountRoutes);
app.use("/trader", traderRoutes);
app.use("/market", marketRoutes);
app.use("/assets", assetsRoutes); // wont be using this because its for single traders, not broker controlled traders
app.use("/clock", clockRoutes);
app.use("/auth", authenticationRoutes);


app.listen(port, "0.0.0.0", () => {
    console.log(`Server is running on port ${port}`);
});
