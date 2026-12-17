# How it works

```text
image + 42 login
       |
  deploy script
       |
TokenizeArt contract  <--- mint() --- mint script or website
       |
  ownerOf(id)   -> address of the owner
  tokenURI(id)  -> JSON with the name, artist and image
```

Deploying puts the contract on the blockchain and fixes the image and artist. Minting then creates one numbered NFT inside that contract. You need the chain, the contract address and the token ID to identify an NFT, because other contracts also have a token #1.

## Where things are stored

| Data | Where |
| --- | --- |
| Owners and approvals | In the contract, handled by OpenZeppelin's ERC-721 |
| Artist login | In the contract, set once by the constructor |
| Image | In a second contract, `ImageStore`, created by the constructor |
| Metadata JSON | Built by `tokenURI` each time it is called |
| Full-size image (2048 x 2048) | IPFS, as an extra copy. The contract does not use it. |
| Contract address | `deployment/sepolia.json` |
| Private key | Hardhat's encrypted keystore on my machine |

The image and JSON are returned as Base64 data URIs. Base64 turns bytes into text so they fit in a URI. Anyone can decode it.

`ImageStore` holds the image bytes as its contract code. On Sepolia this costs about a third of the gas of normal contract storage, which leaves room for a 1024 x 1024 image.

## Functions

Written for this project, in `code/TokenizeArt.sol`:

| Function | What it does |
| --- | --- |
| Constructor | Checks the login and image size, then stores the login and creates `ImageStore` with the image. |
| `mint()` | Gives the next token to the caller. Fails once 42 exist. It is free apart from gas. |
| `tokenURI(id)` | Returns the metadata of an existing token. |
| `totalMinted()`, `MAX_SUPPLY()`, `artist()`, `imageStore()` | Read the stored values. |
| `imageURI()` | Reads the image from `ImageStore` and returns it as a data URI. |

Inherited from OpenZeppelin:

| Function | What it does |
| --- | --- |
| `ownerOf(id)` | Returns the owner, or fails if the token does not exist. |
| `balanceOf(wallet)` | Counts the tokens a wallet owns. |
| `approve`, `setApprovalForAll` | Let another account transfer your tokens. |
| `transferFrom`, `safeTransferFrom` | Move a token. The safe version checks that a receiving contract can handle NFTs. |

## Security

- The contract has no admin. After deployment nobody can change the image, artist or supply, or take a token from its owner.
- Only the owner of a token, or an account they approved, can transfer it.
- `mint()` increases the counter before calling `_safeMint`. `_safeMint` can call code in the receiving contract, and that code could call `mint()` again. With the counter already updated, it cannot reuse an ID or go past 42.
- If a transaction fails, all its changes are undone, including the counter.
- The login may only contain lowercase letters, digits, `-` and `_`, so it cannot break the JSON.
- The private key is never in the repository. The scripts read it from the keystore, and the website leaves signing to MetaMask.
