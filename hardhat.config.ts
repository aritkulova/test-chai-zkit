import type { HardhatUserConfig } from "hardhat/config";

import zkit from "@solarity/hardhat-zkit";

import hardhatToolboxMochaEthersPlugin from "@nomicfoundation/hardhat-toolbox-mocha-ethers";

const config: HardhatUserConfig = {
  plugins: [zkit],
  zkit: {},
};

export default config;
