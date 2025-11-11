import type { HardhatUserConfig } from "hardhat/config";

import zkit from "test-hardhat-zkit";

const config: HardhatUserConfig = {
  plugins: [zkit],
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
