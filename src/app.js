import express from "express";
import cors from "cors";
import ingestRoutes from "./routes/ingest.routes.js";
import chatRoutes from "./routes/chat.routes.js";
import historyRoutes from "./routes/history.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/ingest", ingestRoutes);
app.use("/chat", chatRoutes);
app.use("/history", historyRoutes);

app.use(errorHandler);

export default app;
