import {
	createCollection,
	mplCore
} from '@metaplex-foundation/mpl-core'
import {
	generateSigner,
	keypairIdentity,
} from '@metaplex-foundation/umi'
import { createUmi } from '@metaplex-foundation/umi-bundle-defaults'
import { base58 } from '@metaplex-foundation/umi/serializers'

const createTheCollection = async () => {

	const umi = createUmi('https://api.devnet.solana.com').use(mplCore());

	const walletFile = Bun.file("../../phantom-wallet/id.json")

	const secretKeyArray = await walletFile.json()

	let keypair = umi.eddsa.createKeypairFromSecretKey(Uint8Array.from(secretKeyArray));

	umi.use(keypairIdentity(keypair));

	const metadataUri = "Your collection metadata url";

	const collection = generateSigner(umi)

	const tx = await createCollection(umi, {
		collection: collection,
		name: "Name of your collection",
		uri: metadataUri,
	}).sendAndConfirm(umi)

	const signature = base58.deserialize(tx.signature)[0];


	console.log('\Collection Created')
	console.log('View Transaction on Solana Explorer')
	console.log(`https://explorer.solana.com/tx/${signature}?cluster=devnet`)
	console.log('\n')
	console.log('View NFT on Metaplex Explorer')
	console.log(`https://core.metaplex.com/explorer/${keypair.publicKey}?env=devnet`)

}

// run the wrapper function
createTheCollection()
