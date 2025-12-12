const { MerkleTree } = require('merkletreejs'); // Правильный импорт
const keccak256 = require('keccak256');

const addresses = [
    "0x4d54c5727dbc2f25efe655e49f131797df7c35a9",
    "0x431d7e173a3760efb3784a6a4aadd2f99d786587"
];

// Создаем Merkle Tree
const leaves = addresses.map(addr => keccak256(addr));  // Хешируем адреса
const tree = new MerkleTree(leaves, keccak256, { sortPairs: true });  // Строим дерево

// Получаем Merkle Root
const root = tree.getRoot().toString('hex');
console.log("Merkle Root:", root);

// Получаем Merkle Proof для каждого адреса
addresses.forEach(addr => {
    const leaf = keccak256(addr);
    const proof = tree.getProof(leaf).map(p => p.data.toString('hex'));
    console.log(`Merkle Proof for ${addr}:`, proof);
});