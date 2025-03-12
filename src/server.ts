import express from "express";
import cors from "cors";
import { router as accountRoutes } from "./routes/account";
import { router as paperRoutes } from "./routes/paper";

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.use("/account", accountRoutes);
app.use("/paper", paperRoutes);

app.listen(port, "0.0.0.0", () => {
    console.log(`Server is running on port ${port}`);
});
