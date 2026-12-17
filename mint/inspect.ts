import { readFile } from "node:fs/promises";
import { network } from "hardhat";
import deployment from "../deployment/sepolia.json" with { type: "json" };

const tokenId = process.env.TOKEN_ID ?? "1";

const { ethers } = await network.create();
const contract = await ethers.getContractAt(
  "TokenizeArt",
  deployment.contractAddress,
);
const owner = await contract.ownerOf(tokenId);
const tokenURI = await contract.tokenURI(tokenId);

// base64 text back to bytes
const decode = (uri: string) => Buffer.from(uri.split(",")[1], "base64");
const metadata = JSON.parse(decode(tokenURI).toString());
const image = decode(metadata.image);
const original = await readFile("code/artwork/42-moon-garden.webp");

console.log(`Contract: ${deployment.contractAddress}`);
console.log(`Token:    #${tokenId}`);
console.log(`Owner:    ${owner}`);
console.log(`Name:     ${metadata.name}`);
console.log(`Artist:   ${metadata.artist}`);
console.log(`Image on the blockchain matches my file: ${image.equals(original)}`);
