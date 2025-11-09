import { create, fetchCollection, mplCore } from "@metaplex-foundation/mpl-core";
import { generateSigner, keypairIdentity } from "@metaplex-foundation/umi";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { base58 } from "@metaplex-foundation/umi/serializers";


const main = async () => {
	const wallet = Bun.file("../../phantom-wallet/id.json");
	const contents = await wallet.json()

	const umi = createUmi("https://api.devnet.solana.com").use(mplCore())

	const ownerWallet = umi.eddsa.createKeypairFromSecretKey(Uint8Array.from(contents))

	umi.use(keypairIdentity(ownerWallet));

	console.log(`Owner: ${ownerWallet.publicKey}`);
	console.log(`\n umi using: ${umi.identity.publicKey}`)

	const collectionPubkey = "Bring your own collection pubkey"

	const ownerCollection = await fetchCollection(umi, collectionPubkey)

	console.log(`Collection: ${ownerCollection.name}`)
	console.log(`Collection: ${ownerCollection.publicKey}`)


	const metadataUri = "Url to your NFT asset metadata";

	const assetSigner = generateSigner(umi);

	const tx = await create(umi, {
		asset: assetSigner,
		collection: ownerCollection,
		name: "name of your asset",
		uri: metadataUri,
	}).sendAndConfirm(umi);


	const signature = base58.deserialize(tx.signature)[0];

	console.log(`https://explorer.solana.com/tx/${signature}?cluster=devnet`)

}

main()
