# Setup and use

## 1. Install

Use Node 24.

```sh
nvm use 24
npm ci
npm run compile
```

## 2. Prepare a wallet

1. Create a MetaMask account made only for this project and select the Sepolia network.
2. Get free test ETH from a faucet, for example the [proof-of-work faucet](https://sepolia-faucet.pk910.de/).
3. Store the account's private key in Hardhat's encrypted keystore:

```sh
npx hardhat keystore set SEPOLIA_PRIVATE_KEY
```

Never put the key in a file in the repository.

## 3. Deploy

```sh
npm run deploy
```

This creates a new contract and saves its address in `deployment/sepolia.json`. The commands below use that address. Older contracts and their NFTs stay on the blockchain.

The artist's login and the image are set at the top of `deployment/deploy.ts`. The image is a WebP file of at most 48,000 bytes.

## 4. Mint

```sh
npm run mint
npm run inspect
```

`inspect` shows the owner, name and artist of token 1, and checks that the image on the blockchain matches the file. For another token, use `TOKEN_ID=2 npm run inspect`.

To mint from the website, run `npm run dev`, open `http://127.0.0.1:5173` and click Mint. MetaMask asks you to confirm.

## 5. Show the NFT in MetaMask

Select Sepolia and the account that minted, then import the NFT with the contract address and the token number.

## Problems

| Problem | Fix |
| --- | --- |
| Insufficient funds | Get more test ETH from a faucet. |
| Minting or inspecting fails right after deploying | The public server is a moment behind. Wait ten seconds and try again. |
| `ERC721NonexistentToken` | That number has not been minted on this contract. |
| `SoldOut` | All 42 are minted. Deploy a new contract. |
