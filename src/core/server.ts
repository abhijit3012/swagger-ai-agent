import http from "http";
import createApp from "./app";
import config from "./config";
import logger from "../infrastructure/logging/Logger";

const app = createApp();
const port = config.app.port || 3000;

function start(): http.Server {
  const server = http.createServer(app);

  server.listen(port, () => {
    logger.info(`Server listening on port ${port}`);
  });

  process.on("SIGTERM", () => {
    logger.info("SIGTERM received, shutting down");
    server.close((err) => {
      if (err) {
        logger.error("Error during shutdown", { error: err });
        process.exit(1);
      }
      process.exit(0);
    });
  });

  return server;
}

if (require.main === module) {
  start();
}

export default start;
