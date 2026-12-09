// src/server.ts
import express from "express";
import cors from "cors";
import { ServiceRequestService } from "./services/service-request.service.js";
import { ServiceRequestsApi } from "./api/service-requests.api.js";
import { createServiceRequestRoutes } from "./routes/service-request.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json({ limit: "10kb" }));

const service = new ServiceRequestService();
const api = new ServiceRequestsApi(service);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/requests", createServiceRequestRoutes(api));
app.use(errorHandler);

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
  console.log(`Ufinity backend listening on http://localhost:${PORT}`);
});
