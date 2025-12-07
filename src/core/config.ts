import env from "./env";
import defaultConfig from "../../config/default";
import devConfig from "../../config/development";

export type AppConfig = typeof defaultConfig;

function getConfig(): AppConfig {
  const envName = env.NODE_ENV || "development";

  let cfg: AppConfig = defaultConfig as AppConfig;
  if (envName === "development") {
    cfg = devConfig as AppConfig;
  }

  // override port and logging level from env if present
  cfg.app.port = env.PORT || cfg.app.port;
  cfg.logging.level = env.LOG_LEVEL || cfg.logging.level;

  return cfg;
}

export const config = getConfig();
export default config;
