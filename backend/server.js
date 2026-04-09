const express = require('express');
const cors = require('cors');
const { JsonRpcProvider, formatEther } = require('ethers');
const { generateMnemonic, deriveWallet } = require('./cryptoUtils');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

const provider = new JsonRpcProvider(process.env.RPC_URL || 'https://ethereum-sepolia-rpc.publicnode.com');

// --- SIMULATED STATE ---
let userSessions = {};

const getOrInitSession = (address) => {
    if (!userSessions[address]) {
        userSessions[address] = {
            balance: 1.25, // Starting mock balance
            staked: { ETH: 0, SOL: 10.5, LINK: 0 },
            earned: { ETH: 0, SOL: 0.12, LINK: 0 },
            quests: [
                { id: 'Q1', title: 'Web3 Pioneer', progress: 100, reward: 'Badge: Genesis', status: 'Completed' },
                { id: 'Q2', title: 'DEX Master', progress: 0, reward: '100 XP + Rare NFT', status: 'In Progress' },
                { id: 'Q3', title: 'Bridge Architect', progress: 0, reward: 'Whitelist Spot', status: 'Locked' }
            ],
            votes: {}
        };
    }
    return userSessions[address];
};

// --- MOCK DATA ---
const getMarketData = () => [
    { id: 'ethereum', symbol: 'ETH', name: 'Ethereum', price: 2450.21, change: 2.4, sparkline: '0,10 5,8 10,12 15,7 20,15 25,10 30,18' },
    { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', price: 64230.50, change: -1.2, sparkline: '0,5 5,15 10,8 15,20 20,10 25,18 30,5' },
    { id: 'chainlink', symbol: 'LINK', name: 'Chainlink', price: 18.45, change: 5.7, sparkline: '0,18 5,12 10,15 15,10 20,20 25,15 30,25' },
    { id: 'polygon', symbol: 'MATIC', name: 'Polygon', price: 0.72, change: 0.8, sparkline: '0,10 5,12 10,10 15,14 20,12 25,16 30,14' }
];

const getProposals = (address) => {
    const session = getOrInitSession(address);
    return [
        { id: 'VIP-01', title: 'Expand Treasury to include RWA', status: 'Active', votesFor: 1250000 + (session.votes['VIP-01'] ? 1 : 0), votesAgainst: 200000, deadline: '2 days left', myVote: session.votes['VIP-01'] },
        { id: 'VIP-02', title: 'Reduce Swap Fees to 0.1%', status: 'Active', votesFor: 800000 + (session.votes['VIP-02'] ? 1 : 0), votesAgainst: 900000, deadline: '5 days left', myVote: session.votes['VIP-02'] }
    ];
};

// --- API ENDPOINTS ---

app.get('/api/wallet/generate', (req, res) => {
    try {
        const mnemonic = generateMnemonic();
        res.json({ mnemonic });
    } catch (error) {
        res.status(500).json({ error: 'Failed to generate mnemonic' });
    }
});

app.post('/api/wallet/derive', (req, res) => {
    const { mnemonic, index } = req.body;
    try {
        const walletInfo = deriveWallet(mnemonic, index || 0);
        res.json(walletInfo);
    } catch (error) {
        res.status(500).json({ error: 'Failed' });
    }
});

app.get('/api/balance/:address', async (req, res) => {
    const session = getOrInitSession(req.params.address);
    res.json({ address: req.params.address, balance: session.balance.toString() });
});

// Interactive Logic
app.post('/api/tx/send', (req, res) => {
    const { address, to, amount } = req.body;
    const session = getOrInitSession(address);
    const val = parseFloat(amount);
    if (session.balance < val + 0.001) return res.status(400).json({ error: 'Insufficient funds' });
    
    session.balance -= (val + 0.001); // Deduct amount + gas
    res.json({ success: true, hash: '0x' + Math.random().toString(36).substring(2, 15), newBalance: session.balance });
});

app.post('/api/swap/execute', (req, res) => {
    const { address, fromAsset, toAsset, amount } = req.body;
    const session = getOrInitSession(address);
    const val = parseFloat(amount);
    
    if (fromAsset === 'ETH') {
        if (session.balance < val) return res.status(400).json({ error: 'Insufficient ETH' });
        session.balance -= val;
        // Mock swap: add to another asset or just confirm
        session.quests[1].progress = Math.min(100, session.quests[1].progress + 25);
        res.json({ success: true, received: (val * 2450).toFixed(2), newBalance: session.balance });
    } else {
        res.status(400).json({ error: 'Currently only ETH swaps supported' });
    }
});

app.post('/api/governance/vote', (req, res) => {
    const { address, proposalId, voteType } = req.body;
    const session = getOrInitSession(address);
    session.votes[proposalId] = voteType;
    res.json({ success: true, proposals: getProposals(address) });
});

app.get('/api/market', (req, res) => res.json(getMarketData()));
app.get('/api/governance/:address', (req, res) => res.json(getProposals(req.params.address)));
app.get('/api/quests/:address', (req, res) => res.json(getOrInitSession(req.params.address).quests));

// Additional VAST data (Static/Mock)
app.get('/api/nfts/:address', (req, res) => res.json([
    { id: '1', name: 'Cyber Punk #1282', collection: 'Neo-Genesis', image: 'https://img.freepik.com/free-vector/cyperpunk-concept-background_23-2148766113.jpg', rarity: 'Legendary' }
]));
app.get('/api/news', (req, res) => res.json([
    { id: '1', title: 'Pectra Upgrade Imminent', category: 'Tech', time: '1h ago', snippet: 'Network readiness at 98%.' }
]));
app.get('/api/calendar', (req, res) => res.json([
    { date: 'Mar 25', title: 'Web3 Summit', impact: 'High', type: 'Event' }
]));
app.get('/api/airdrops', (req, res) => res.json([
    { id: 'AD-01', project: 'ZkSync', status: 'Verification', estimate: '$500+', tasks: '3/5', priority: 'High' }
]));
app.get('/api/gas', (req, res) => res.json({ ethereum: { medium: 18 } }));
app.get('/api/alerts', (req, res) => res.json([{ id: '1', message: 'Mainnet Healthy', time: 'Now' }]));
app.get('/api/history/:address', (req, res) => res.json([]));
app.get('/api/staking', (req, res) => res.json([]));
app.get('/api/academy', (req, res) => res.json([]));
app.get('/api/bridge/routes', (req, res) => res.json([]));

app.listen(PORT, () => console.log(`PRO Terminal Backend running on port ${PORT}`));
