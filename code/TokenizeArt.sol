// SPDX-License-Identifier: MIT
pragma solidity 0.8.34;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {Base64} from "@openzeppelin/contracts/utils/Base64.sol";
import {Strings} from "@openzeppelin/contracts/utils/Strings.sol";

// image as contract, cost less
contract ImageStore {
    constructor(bytes memory image) {
        // returned bytes = contract code = image
        assembly ("memory-safe") {
            return(add(image, 32), mload(image))
        }
    }
}

// the NFT, 42 copies, all on-chain
contract TokenizeArt is ERC721 {
    uint256 public constant MAX_SUPPLY = 42;
    uint256 public totalSupply;
    string public artist;
    address public immutable imageStore;

    error SoldOut();
    error InvalidArtist();
    error InvalidArtwork();

    constructor(string memory studentLogin, bytes memory image) ERC721("42 - Moon Garden", "ART42") {
        bytes memory login = bytes(studentLogin);
        if (login.length == 0 || login.length > 32) revert InvalidArtist();
        // only a-z 0-9 - _, else JSON breaks
        for (uint256 i; i < login.length; ++i) {
            bytes1 character = login[i];
            bool valid = (character >= 0x61 && character <= 0x7a)
                || (character >= 0x30 && character <= 0x39)
                || character == 0x2d || character == 0x5f;
            if (!valid) revert InvalidArtist();
        }
        if (image.length == 0 || image.length > 48000) revert InvalidArtwork();
        artist = studentLogin;
        imageStore = address(new ImageStore(image));
    }

    // get image from blockchain
    function imageURI() public view returns (string memory) {
        return string.concat("data:image/webp;base64,", Base64.encode(imageStore.code));
    }

    // anyone can mint, caller owns it
    function mint() external returns (uint256 tokenId) {
        if (totalSupply == MAX_SUPPLY) revert SoldOut();
        // count first, no double mint
        tokenId = ++totalSupply;
        _safeMint(msg.sender, tokenId);
    }

    // name, artist, image, read by MetaMask
    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        // not minted = stop
        _requireOwned(tokenId);
        string memory edition = Strings.toString(tokenId);
        bytes memory metadata = abi.encodePacked(
            '{"name":"42 - Moon Garden #', edition,
            '","description":"An astronaut plants a garden on the Moon. ',
            'Image and metadata stored on-chain. Edition of 42.",',
            '"artist":"', artist, '","image":"', imageURI(),
            '","attributes":[{"trait_type":"Artist","value":"', artist,
            '"},{"trait_type":"Edition","value":', edition,
            '},{"trait_type":"Medium","value":"On-chain WebP"}]}'
        );
        // base64 = bytes as text, not encryption
        return string.concat("data:application/json;base64,", Base64.encode(metadata));
    }
}
