import { Request, Response, NextFunction } from "express";
import logger from "../../infrastructure/logging/Logger";

export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const { method, url } = req;
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    logger.info(`${method} ${url} ${res.statusCode} - ${duration}ms`);
  });

  next();
}

export default requestLogger;
