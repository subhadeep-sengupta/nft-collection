# Mint Your Own mint 

This project demonstrates how to create and mint NFTs on Solana Devnet using the Metaplex MPL Core libraries and the Umi framework. It includes scripts for creating a Core Collection and minting assets (NFT characters) into the collection.

## Prerequisites
- Bun runtime installed.
- Solana CLI configured with access to devnet.
- Basic familiratiy with Solana, Metaplex Core and NFTs.

## Setup
1. Clone the repo and navigate to the project directory
```bash
git clone https://github.com/subhadeep-sengupta/nft-collection.git && cd nft-collection
```
2. Install dependencies (I prefer Bun):
```bash
bun install
```
3. Import your wallet secret key JSON file path relative to the scripts.

4. Update the metadata URI links in the scripts if you modify or host your own JSON asset metadata.

## Scripts

create-collection.ts

Creates a new Core Collection on Solana Devnet with your desired name and links it with hosted collection metadata JSON.

### Usage:
```bash
bun create-collection.ts
```
Outputs the collection public key and transaction signature URLs for Solana Explorer and Metaplex Core Explorer.

create-nft.ts

Fetches an existing collection by public key, then creates and mints a new NFT asset linked to the fetched collection with specified metadata URI.

### Usage:

Replace the collection public key with your collection public key.

```bash
bun create-nft.ts
```

Outputs the mint transaction signature URL for Solana Explorer.

## Notes

- The wallet used must be the update authority for the collection and have signing permissions.

- generateSigner creates a keypair to control new collections and assets during creation.

- Transactions are confirmed before proceeding.

- Replace example metadata URIs with your own hosted files (IPFS, Arweave, or HTTPS).

- The "creators" field in metadata ensures royalties are attributed.

After creating the NFTs you can now trade them with your peers

### The Problems with this way trading are
1. Trust Issues

When trading NFTs with another person directly, you have to trust that they’ll keep their word. If you send your NFT first, the other person might just disappear without sending you anything in return. There’s no safety net or system to make sure everyone plays fair.

2. It's slow and cumbersome

Finding someone to trade with, talking to them, and working out a deal all take a lot of time. You usually have to message back and forth, hope they respond, and wait for the right moment. This slow process makes it much harder to find buyers or get quick trades done.

3. No Clear Idea of Value

It can be really tough to figure out what your NFT is actually worth. Because there’s no open marketplace, the price you get depends on your bargaining skills or guesswork, not on what other people might be willing to pay. This means you could miss out or get a bad deal without even realizing it.

### It is an existing problem so there is a solution - NFT marketplace

NFTs should be traded using a decentralized NFT marketplace or escrow protocol on Solana (such as Magic Eden or Tensor). These platforms provide:

1. No Need to Trust Anyone

Marketplaces use smart contracts to run trades automatically. That means if you buy or sell an NFT, the payment and the NFT are swapped at the exact same time; nobody has to trust the other person to send it later. If either side doesn’t do what they promised, the deal just doesn’t happen.

2. Way more efficient

Instead of hunting for buyers and going back and forth, you just list your NFT for sale or bid on one you want. Everyone can see what’s available right away, and trades can happen instantly with people all over the world.

3. Clear and Fair Pricing

NFT marketplaces show everyone the latest sale prices, bids, and current offers. This helps everyone see what the real market value is and decide if something is a good deal or not. You don’t have to guess or rely on word of mouth.
