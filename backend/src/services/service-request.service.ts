import crypto from "node:crypto";
import {
  CreateServiceRequestDto,
  UpdateRequestStatusDto,
} from "../dtos/service-request.dto.js";
import {
  ALLOWED_REQUEST_TRANSITIONS,
  RequestStatus,
  ServiceRequest,
} from "../models/service-request.model.js";

export interface HttpError extends Error {
  statusCode: number;
}

function createHttpError(statusCode: number, message: string): HttpError {
  const err = new Error(message) as HttpError;
  err.statusCode = statusCode;
  return err;
}

export class ServiceRequestService {
  private readonly items = new Map<string, ServiceRequest>();

  constructor() {
    const now = new Date().toISOString();
    const seed: ServiceRequest = {
      id: "REQ-1001",
      title: "Provision staging environment access",
      requester: "Platform Team",
      priority: "HIGH",
      status: "OPEN",
      createdAt: now,
      updatedAt: now,
    };
    this.items.set(seed.id, seed);
  }

  private generateUniqueId(): string {
    let id = "";
    do {
      const num = crypto.randomInt(1002, 10000);
      id = `REQ-${num}`;
    } while (this.items.has(id));
    return id;
  }

  createRequest(dto: CreateServiceRequestDto): ServiceRequest {
    const now = new Date().toISOString();
    const id = this.generateUniqueId();

    const record: ServiceRequest = {
      id,
      title: dto.title.trim(),
      requester: dto.requester.trim(),
      priority: dto.priority,
      status: "OPEN",
      createdAt: now,
      updatedAt: now,
    };

    this.items.set(id, record);
    return record;
  }

  listRequests(statusFilter?: RequestStatus): ServiceRequest[] {
    const all = Array.from(this.items.values()).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );

    if (!statusFilter) {
      return all;
    }

    return all.filter((item) => item.status === statusFilter);
  }

  updateStatus(id: string, dto: UpdateRequestStatusDto): ServiceRequest {
    const existing = this.items.get(id);
    if (!existing) {
      throw createHttpError(404, `Service request ${id} not found`);
    }

    const allowed = ALLOWED_REQUEST_TRANSITIONS[existing.status];
    if (!allowed.includes(dto.status)) {
      throw createHttpError(
        409,
        `Cannot transition from ${existing.status} to ${dto.status}`
      );
    }

    const updated: ServiceRequest = {
      ...existing,
      status: dto.status,
      updatedAt: new Date().toISOString(),
    };

    this.items.set(id, updated);
    return updated;
  }

  getById(id: string): ServiceRequest {
    const existing = this.items.get(id);
    if (!existing) {
        throw createHttpError(404, `Service request ${id} not found`);
    }
    return existing;
 }

}
