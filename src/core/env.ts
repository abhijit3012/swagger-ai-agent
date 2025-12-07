import fs from "fs";
import path from "path";
import dotenv from "dotenv";

export interface Env {
  NODE_ENV: string;
  PORT: number;
  LOG_LEVEL: string;
}

function loadEnvFile(): void {
  const base = process.cwd();
  const env = process.env.NODE_ENV || "development";
  const candidates = [`.env.${env}`, ".env"];

  for (const name of candidates) {
    const p = path.join(base, name);
    if (fs.existsSync(p)) {
      dotenv.config({ path: p });
      return;
    }
  }

  // fallback: try loading from project root .env
  dotenv.config();
}

loadEnvFile();

export const env: Env = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: process.env.PORT ? Number(process.env.PORT) : 3000,
  LOG_LEVEL: process.env.LOG_LEVEL || "info",
};

export default env;
