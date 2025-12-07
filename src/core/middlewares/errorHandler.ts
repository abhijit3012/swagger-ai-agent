import { Request, Response, NextFunction } from "express";
import logger from "../../infrastructure/logging/Logger";

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction): void {
  logger.error("Unhandled error", { error: err?.message || err });
  const status = err?.status || 500;
  res.status(status).json({
    error: {
      message: err?.message || "Internal Server Error",
      details: err?.details || undefined,
    },
  });
}

export default errorHandler;
