import type { HardhatUserConfig } from "hardhat/config";

import _config from "../../hardhat.config";

const config: HardhatUserConfig = {
  ..._config,
  plugins: [],
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
      evmVersion: "paris",
    },
  },
};

export default config;
