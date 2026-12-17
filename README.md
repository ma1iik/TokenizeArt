# TokenizeArt: 42 - Moon Garden

This is an ERC-721 collection of 42 NFTs on Ethereum Sepolia. All 42 show the same artwork, and each has its own number and owner. The contract stores both the image and the metadata. There is also a small website for minting.

| | |
| --- | --- |
| Network | Ethereum Sepolia (chain ID 11155111) |
| Contract | [`0xA9Fea1C5AC53de06d28e3Cec7eB69FD71d1acC15`](https://sepolia.etherscan.io/address/0xA9Fea1C5AC53de06d28e3Cec7eB69FD71d1acC15) |
| First token | #1, owned by `0x73545154041B19e26c6540EAAB193cA7534C30eE` |
| Full-size image on IPFS | [`ipfs://bafybeif2ycfxbwmxtqiwdsacj3s45dbv7ohjixufxku6fldcbyl4sgp3ou`](https://gateway.pinata.cloud/ipfs/bafybeif2ycfxbwmxtqiwdsacj3s45dbv7ohjixufxku6fldcbyl4sgp3ou) |

## Choices

| Choice | Why |
| --- | --- |
| Ethereum Sepolia | It is Ethereum's public test network. Test ETH is free, and MetaMask and Etherscan both support it. |
| Solidity | It is the main language for Ethereum contracts, and OpenZeppelin is written in it. |
| OpenZeppelin | It provides a tested ERC-721 implementation, so the contract here only adds the limit of 42, the artist, the image and the metadata. |
| Hardhat | Deploying and minting are scripts in this repository, so anyone can run them again. In Remix it would be done by hand. |
| Image stored on-chain | The NFT does not depend on a server or a company. On-chain storage is expensive, so the contract holds a 1024 x 1024 version. IPFS has an extra copy of the 2048 x 2048 original, which the NFT does not use. |

BNB Smart Chain Testnet, the subject's example, would run the same kind of contract, because BEP-721 matches ERC-721. I chose Sepolia because test ETH was easier to get.

## Repository

```text
code/            The contract and its image
deployment/      The deployment script and the contract's address
mint/            The scripts that mint and show an NFT, and the website
documentation/   How it works and how to use it
```

## Use it

Follow [the setup](documentation/setup.md) once, then:

```sh
npm run deploy     # put a new contract on Sepolia
npm run mint       # mint one NFT
npm run inspect    # show its owner, name and artist
npm run dev        # open the minting website
```

[How it works](documentation/architecture.md) explains the contract, its functions and its security.
