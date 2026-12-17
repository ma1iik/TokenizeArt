import { readFile, writeFile } from "node:fs/promises";
import { network } from "hardhat";

const artist = "misrailo"; // my 42 login
const image = await readFile("code/artwork/42-moon-garden.webp");

const { ethers } = await network.create();

// image needs ~82M gas, server estimates max 50M
// so limit set by hand
const contract = await ethers.deployContract("TokenizeArt", [artist, image], {
  gasLimit: 90_000_000,
});
const transactionHash = contract.deploymentTransaction()!.hash;
console.log(`Transaction: ${transactionHash}`);
await contract.waitForDeployment();

// save address for mint and website
const contractAddress = await contract.getAddress();
const record = { network: "Ethereum Sepolia", contractAddress, transactionHash };
await writeFile("deployment/sepolia.json", JSON.stringify(record, null, 2) + "\n");
console.log(`Contract: ${contractAddress}`);
