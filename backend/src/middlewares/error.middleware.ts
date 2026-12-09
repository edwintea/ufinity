// src/middlewares/error.middleware.ts
import { Request, Response, NextFunction } from "express";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const custom = err as Error & { statusCode?: number };
  const statusCode = custom?.statusCode ?? 400;
  const message = custom?.message ?? "Unexpected server error";

  res.status(statusCode).json({
    error: { message },
  });
}
