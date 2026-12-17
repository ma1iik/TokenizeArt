import { network } from "hardhat";
import deployment from "../deployment/sepolia.json" with { type: "json" };

const { ethers } = await network.create();
const contract = await ethers.getContractAt(
  "TokenizeArt",
  deployment.contractAddress,
);

const transaction = await contract.mint();
console.log(`Transaction: ${transaction.hash}`);
const receipt = await transaction.wait();

// mint event: from, to, number
const [, owner, tokenId] = receipt.logs[0].args;
console.log(`Minted token #${tokenId} to ${owner}`);
