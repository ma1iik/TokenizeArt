import "./style.css";
import { BrowserProvider, Contract, JsonRpcProvider } from "ethers";
import type { Eip1193Provider } from "ethers";
import deployment from "../../../deployment/sepolia.json" with { type: "json" };

// contract functions we use
const abi = [
  "function mint() returns (uint256)",
  "function totalSupply() view returns (uint256)",
  "function imageURI() view returns (string)",
  "event Transfer(address indexed from, address indexed to, uint256 indexed tokenId)",
];

const image = document.querySelector("img")!;
const counter = document.querySelector("#minted")!;
const button = document.querySelector("button")!;
const message = document.querySelector("#message")!;

// reading = free, no wallet
const server = new JsonRpcProvider("https://ethereum-sepolia-rpc.publicnode.com");
const reader = new Contract(deployment.contractAddress, abi, server);

// find MetaMask, ignore other wallets
let metamask: Eip1193Provider | undefined;
window.addEventListener("eip6963:announceProvider", (event) => {
  const { info, provider } = (event as CustomEvent).detail;
  if (info.rdns === "io.metamask") metamask = provider;
});
window.dispatchEvent(new Event("eip6963:requestProvider"));

async function showCount() {
  const minted = Number(await reader.totalSupply());
  counter.textContent = String(minted);
  button.disabled = minted === 42;
}

async function mint() {
  if (!metamask) {
    message.textContent = "Install MetaMask to mint.";
    return;
  }
  button.disabled = true;
  message.textContent = "Confirm in MetaMask.";
  try {
    await metamask.request({ method: "eth_requestAccounts" });
    // switch to Sepolia, 0xaa36a7 = 11155111
    await metamask.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: "0xaa36a7" }],
    });
    const signer = await new BrowserProvider(metamask).getSigner();
    const contract = new Contract(deployment.contractAddress, abi, signer);
    const transaction = await contract.mint();
    message.textContent = "Sent. Waiting for confirmation.";
    const receipt = await transaction.wait();
    message.textContent = `Number ${receipt.logs[0].args.tokenId} is yours.`;
    await showCount();
  } catch (error) {
    // both codes = user cancelled
    const { code } = error as { code?: string | number };
    message.textContent = code === 4001 || code === "ACTION_REJECTED"
      ? "You cancelled the request."
      : "Minting did not work. Check MetaMask and your test ETH.";
  }
  button.disabled = counter.textContent === "42";
}

button.addEventListener("click", mint);

try {
  await showCount();
  image.src = await reader.imageURI(); // image from contract
} catch {
  message.textContent = "Could not load the contract. Reload the page.";
}
