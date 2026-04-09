const { Wallet, Mnemonic } = require('ethers');

/**
 * Generates a new 12-word mnemonic phrase.
 */
function generateMnemonic() {
    const entropy = Mnemonic.fromEntropy(require('crypto').randomBytes(16));
    return entropy.phrase;
}

/**
 * Derives a wallet from a mnemonic and an optional path index.
 * Default path: m/44'/60'/0'/0/0
 */
function deriveWallet(mnemonic, index = 0) {
    const path = `m/44'/60'/0'/0/${index}`;
    const mnemonicInstance = Mnemonic.fromPhrase(mnemonic);
    const wallet = Wallet.fromPhrase(mnemonic, mnemonicInstance.password, path);
    return {
        address: wallet.address,
        privateKey: wallet.privateKey,
        path: path
    };
}

/**
 * Signs a transaction object.
 */
async function signTransaction(privateKey, transaction) {
    const wallet = new Wallet(privateKey);
    return await wallet.signTransaction(transaction);
}

module.exports = {
    generateMnemonic,
    deriveWallet,
    signTransaction
};
