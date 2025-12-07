import { createLogger, format, transports } from "winston";
import path from "path";
import fs from "fs";
import config from "../../core/config";

const logDir = path.resolve(process.cwd(), config.logging?.dir || "logs");
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

const logger = createLogger({
  level: config.logging?.level || "info",
  format: format.combine(
    format.timestamp(),
    format.printf(({ timestamp, level, message, ...meta }) => {
      const metaStr = Object.keys(meta).length ? JSON.stringify(meta) : "";
      return `${timestamp} [${level}]: ${message} ${metaStr}`;
    })
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: path.join(logDir, "combined.log") }),
    new transports.File({ filename: path.join(logDir, "error.log"), level: "error" }),
  ],
});

export default logger;
