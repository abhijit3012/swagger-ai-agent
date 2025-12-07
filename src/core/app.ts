import express, { Application } from "express";
import bodyParser from "body-parser";
import { requestLogger } from "./middlewares/requestLogger";
import { errorHandler } from "./middlewares/errorHandler";
import logger from "../infrastructure/logging/Logger";

export function createApp(): Application {
  const app = express();

  app.use(bodyParser.json({ limit: "2mb" }));
  app.use(requestLogger);

  // Basic health route
  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  // mount API router placeholder
  app.use("/api", (_req, res) => {
    res.status(404).json({ message: "API routes not implemented" });
  });

  // error handler (last middleware)
  app.use(errorHandler);

  logger.info("Express app created");
  return app;
}

export default createApp;
