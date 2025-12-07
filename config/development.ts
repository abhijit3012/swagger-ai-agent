import defaultConfig from "./default";

const devConfig = {
  ...defaultConfig,
  app: {
    ...defaultConfig.app,
    port: process.env.PORT ? Number(process.env.PORT) : 3000,
  },
};

export default devConfig;
