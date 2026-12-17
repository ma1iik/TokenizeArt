import { configVariable, defineConfig } from "hardhat/config";
import hardhatEthers from "@nomicfoundation/hardhat-ethers";
import hardhatKeystore from "@nomicfoundation/hardhat-keystore";

export default defineConfig({
  plugins: [hardhatEthers, hardhatKeystore],
  paths: {
    sources: "./code",
    artifacts: "./build/artifacts",
    cache: "./build/cache",
  },
  solidity: {
    version: "0.8.34",
    settings: { optimizer: { enabled: true, runs: 200 }, evmVersion: "cancun" },
  },
  networks: {
    sepolia: {
      type: "http",
      chainId: 11155111,
      url: "https://ethereum-sepolia-rpc.publicnode.com",
      // key name only, real key in keystore
      accounts: [configVariable("SEPOLIA_PRIVATE_KEY")],
    },
  },
});
