// src/routes/service-request.routes.ts
import { Router } from "express";
import { ServiceRequestsApi } from "../api/service-requests.api.js";

export function createServiceRequestRoutes(api: ServiceRequestsApi): Router {
  const router = Router();
  router.post("/", api.create);
  router.get("/", api.list);
  router.patch("/:id/status", api.patchStatus);
  return router;
}
