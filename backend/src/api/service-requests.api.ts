// src/api/service-requests.api.ts
import { Request, Response, NextFunction } from "express";
import {
  parseCreateServiceRequestDto,
  parseUpdateRequestStatusDto,
  toServiceRequestResponseDto,
} from "../dtos/service-request.dto.js";
import { RequestStatus } from "../models/service-request.model.js";
import { ServiceRequestService } from "../services/service-request.service.js";

const VALID_STATUSES: RequestStatus[] = [
  "OPEN",
  "IN_PROGRESS",
  "RESOLVED",
  "CLOSED",
];

export class ServiceRequestsApi {
  constructor(private readonly service: ServiceRequestService) {}

  create = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const dto = parseCreateServiceRequestDto(req.body);
      const created = this.service.createRequest(dto);
      res.status(201).json({ data: toServiceRequestResponseDto(created) });
    } catch (err) {
      next(err);
    }
  };

  list = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const rawStatus =
        typeof req.query.status === "string" && req.query.status.length > 0
          ? req.query.status
          : undefined;

      if (rawStatus && !VALID_STATUSES.includes(rawStatus as RequestStatus)) {
        const err = new Error("Invalid status filter") as Error & {
          statusCode?: number;
        };
        err.statusCode = 400;
        throw err;
      }

      const list = this.service.listRequests(rawStatus as RequestStatus | undefined);
      res.status(200).json({ data: list.map(toServiceRequestResponseDto) });
    } catch (err) {
      next(err);
    }
  };

  patchStatus = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const id = String(req.params.id || "").trim();
      if (!id) {
        const err = new Error("Request id is required") as Error & {
          statusCode?: number;
        };
        err.statusCode = 400;
        throw err;
      }
      const dto = parseUpdateRequestStatusDto(req.body);
      const updated = this.service.updateStatus(id, dto);
      res.status(200).json({ data: toServiceRequestResponseDto(updated) });
    } catch (err) {
      next(err);
    }
  };
}
