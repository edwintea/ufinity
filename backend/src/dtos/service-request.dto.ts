import {
  RequestPriority,
  RequestStatus,
  ServiceRequest,
} from "../models/service-request.model.js";

export interface CreateServiceRequestDto {
  title: string;
  requester: string;
  priority: RequestPriority;
}

export interface UpdateRequestStatusDto {
  status: RequestStatus;
}

export interface ServiceRequestResponseDto {
  id: string;
  title: string;
  requester: string;
  priority: RequestPriority;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
}

const PRIORITIES: RequestPriority[] = ["LOW", "MEDIUM", "HIGH"];
const STATUSES: RequestStatus[] = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];

export function parseCreateServiceRequestDto(
  body: unknown
): CreateServiceRequestDto {
  if (!body || typeof body !== "object") {
    throw new Error("Request body must be a JSON object");
  }

  const raw = body as Record<string, unknown>;
  const title = typeof raw.title === "string" ? raw.title.trim() : "";
  const requester =
    typeof raw.requester === "string" ? raw.requester.trim() : "";
  const priority = raw.priority as RequestPriority;

  if (title.length < 3 || title.length > 140) {
    throw new Error("title must be between 3 and 140 characters");
  }
  if (requester.length < 2 || requester.length > 100) {
    throw new Error("requester must be between 2 and 100 characters");
  }
  if (!PRIORITIES.includes(priority)) {
    throw new Error("priority must be LOW, MEDIUM, or HIGH");
  }

  return { title, requester, priority };
}

export function parseUpdateRequestStatusDto(
  body: unknown
): UpdateRequestStatusDto {
  if (!body || typeof body !== "object") {
    throw new Error("Request body must be a JSON object");
  }

  const raw = body as Record<string, unknown>;
  const status = raw.status as RequestStatus;

  if (!STATUSES.includes(status)) {
    throw new Error("Invalid status value");
  }

  return { status };
}

export function toServiceRequestResponseDto(
  item: ServiceRequest
): ServiceRequestResponseDto {
  return {
    id: item.id,
    title: item.title,
    requester: item.requester,
    priority: item.priority,
    status: item.status,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}
