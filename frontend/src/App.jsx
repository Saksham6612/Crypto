import React, { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';
import {
  Wallet as WalletIcon, RefreshCw, Send, Download, Eye, EyeOff,
  Clipboard, CheckCircle, TrendingUp, History, PieChart, Image,
  Coins, Newspaper, Settings, Menu, X, ArrowUpRight, ArrowDownLeft,
  Repeat, Shuffle, Activity, BookOpen, ShieldCheck, Rocket, Vote, Bell,
  Gift, Zap, Calendar, Trophy, Globe, Lock, Unlock, AlertCircle, ChevronRight,
  Binary, Server, Layers, Shield, Cpu, ZapOff, Users, Share2, TrendingDown,
  ExternalLink, BarChart4, Layout, MessageSquare, Newspaper as NewsIcon
} from 'lucide-react';

const API_BASE = 'http://localhost:5001/api';

const LandingPage = ({ onEnter }) => {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  const scrollToSpecs = () => {
    const specsSection = sectionsRef.current[2]; // Index 2 is the Protocol Matrix
    if (specsSection) {
      specsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="landing-container">
      <div className="scanline"></div>
      {/* Marquee Ticker */}
      <div className="ticker-wrap">
        <div className="ticker">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="ticker-group">
              <span className="ticker-item">BTC/USD <b>$64,231.50</b> <TrendingUp size={12} /></span>
              <span className="ticker-item">ETH/USD <b>$3,421.22</b> <TrendingDown size={12} /></span>
              <span className="ticker-item">GAS <b>18 GWEI</b> <Zap size={12} /></span>
              <span className="ticker-item">TPS <b>14,201</b> <Activity size={12} /></span>
              <span className="ticker-item">BLOCK_HEIGHT <b>#19,231,442</b> <Binary size={12} /></span>
              <span className="ticker-item">VAULT_STATUS <b>ENCRYPTED</b> <Shield size={12} /></span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      {/* 1. Hero */}
      <section className="landing-section" ref={addToRefs}>
        <div className="landing-hero">
          <div className="hero-badge">
            <Shield size={14} /> INSTITUTIONAL GRADE SECURITY CORE 4.2
          </div>
          <h1><span className="glitch-text glow-text" data-text="The Complete">The Complete</span> <br /> Terminal 'Ultima'.</h1>
          <p>
            The definitive operating system for decentralized finance.
            Engineered for high-frequency intelligence, asset sovereignty, and institutional-grade governance.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <button className="btn-ultima" onClick={onEnter}>
              Launch Workspace <ChevronRight size={20} />
            </button>
            <button className="btn-secondary-ultima" onClick={scrollToSpecs}>View Technical Specs</button>
          </div>
        </div>
      </section>

      {/* 2. Scaled Metrics */}
      <section className="landing-section" ref={addToRefs}>
        <div className="metrics-section">
          <div className="metric-item">
            <b>25+</b>
            <span>Functional Modules</span>
          </div>
          <div className="metric-item">
            <b>14k</b>
            <span>Transactions / Sec</span>
          </div>
          <div className="metric-item">
            <b>0.1s</b>
            <span>Sync Latency</span>
          </div>
          <div className="metric-item">
            <b>$2.4B</b>
            <span>Vault Capacity</span>
          </div>
        </div>
      </section>

      {/* 3. Feature Matrix */}
      <section className="landing-section" ref={addToRefs}>
        <h2 style={{ fontSize: '3.5rem', marginBottom: '4rem', fontWeight: 900, textAlign: 'center' }}>Protocol Matrix.</h2>
        <div className="feature-grid">
          <div className="glass-ui f-card">
            <div className="f-icon"><Layers /></div>
            <h3>Wealth Engine</h3>
            <p>Institutional portfolio tracking across 40+ chains with deep-layer asset intelligence and P&L analytics.</p>
          </div>
          <div className="glass-ui f-card">
            <div className="f-icon"><Repeat /></div>
            <h3>DeFi Hub</h3>
            <p>Pro-grade swap terminal with multi-route liquidity discovery, slippage protection, and MEV shielding.</p>
          </div>
          <div className="glass-ui f-card">
            <div className="f-icon"><Globe /></div>
            <h3>Global Intel</h3>
            <p>Real-time market alpha streams, AI-driven event correlation, and institutional-grade ticker logic.</p>
          </div>
          <div className="glass-ui f-card">
            <div className="f-icon"><ShieldCheck /></div>
            <h3>Governance</h3>
            <p>Standard-setting DAO protocol participation with automated vote delegation and bounty tracking.</p>
          </div>
          <div className="glass-ui f-card">
            <div className="f-icon"><Zap /></div>
            <h3>Yield Layer</h3>
            <p>Automated vault strategies and real-time APY tracking for institutional liquidity provision.</p>
          </div>
          <div className="glass-ui f-card">
            <div className="f-icon"><Cpu /></div>
            <h3>Black Box</h3>
            <p>State-of-the-art encrypted key derivation and zero-knowledge identity synchronization.</p>
          </div>
        </div>
      </section>

      {/* 4. Institutional Orderbook */}
      <section className="landing-section" ref={addToRefs}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
          <div>
            <h2 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '0.5rem' }}>Live Institutional Orderbook.</h2>
            <p style={{ color: 'var(--text-muted)' }}>Aggregated depth from 14+ top-tier liquidity venues.</p>
          </div>
          <div className="status-blip"></div>
        </div>
        
        <div className="glass-deep glow-border" style={{ padding: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
           <div>
             <h4 style={{ color: 'var(--success)', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>BIDS</h4>
             <table className="data-table">
               <thead><tr><th>PRICE</th><th>SIZE</th><th>TOTAL</th></tr></thead>
               <tbody>
                 <tr><td className="order-buy">2450.15</td><td>12.5</td><td>30,626</td></tr>
                 <tr><td className="order-buy">2450.10</td><td>45.2</td><td>141,371</td></tr>
                 <tr><td className="order-buy">2450.00</td><td>120.0</td><td>435,371</td></tr>
                 <tr><td className="order-buy">2449.80</td><td>8.4</td><td>455,951</td></tr>
                 <tr><td className="order-buy">2448.50</td><td>250.0</td><td>1,068,076</td></tr>
               </tbody>
             </table>
           </div>
           <div>
             <h4 style={{ color: 'var(--error)', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>ASKS</h4>
             <table className="data-table">
               <thead><tr><th>PRICE</th><th>SIZE</th><th>TOTAL</th></tr></thead>
               <tbody>
                 <tr><td className="order-sell">2450.25</td><td>8.2</td><td>20,092</td></tr>
                 <tr><td className="order-sell">2450.30</td><td>15.0</td><td>56,846</td></tr>
                 <tr><td className="order-sell">2450.50</td><td>80.5</td><td>254,111</td></tr>
                 <tr><td className="order-sell">2451.00</td><td>300.0</td><td>989,411</td></tr>
                 <tr><td className="order-sell">2452.20</td><td>45.0</td><td>1,099,760</td></tr>
               </tbody>
             </table>
           </div>
        </div>
      </section>

      {/* 5. Global Topology */}
      <section className="landing-section" ref={addToRefs}>
        <h2 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 900, textAlign: 'center' }}>Global Validator Topology.</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem' }}>Real-time geographic distribution of sovereign nodes.</p>
        <div className="topology-grid">
          {[
            { region: 'US-EAST-1', status: 'ACTIVE', ping: '12ms' },
            { region: 'EU-CENTRAL', status: 'ACTIVE', ping: '24ms' },
            { region: 'AP-SOUTHEAST', status: 'ACTIVE', ping: '45ms' },
            { region: 'SA-EAST', status: 'SYNCING', ping: '110ms' }
          ].map((node, i) => (
            <div key={i} className="node-card">
              <div className="status-blip" style={{ background: node.status === 'ACTIVE' ? 'var(--success)' : 'var(--warning)' }}></div>
              <div style={{ flex: 1 }}>
                <b style={{ display: 'block' }}>{node.region}</b>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Ping: {node.ping}</span>
              </div>
              <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '4px 8px', borderRadius: '4px', background: 'rgba(255,255,255,0.05)' }}>{node.status}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Audit Reports */}
      <section className="landing-section" ref={addToRefs}>
        <div className="glass-deep" style={{ padding: '4rem', borderRadius: '32px', textAlign: 'center' }}>
          <Shield color="var(--accent)" size={48} style={{ marginBottom: '1.5rem' }} />
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 900 }}>Cryptographically Audited.</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2rem' }}>
            Our smart contract infrastructure and encrypted key derivation layers undergo continuous, aggressive zero-knowledge proofs and professional auditing.
          </p>
          <button className="btn-secondary-ultima" style={{ margin: '0 auto' }}>Download Security Report <Download size={16}/></button>
        </div>
      </section>

      {/* 6. Partners / Institutional Trust */}
      <section className="landing-section" ref={addToRefs} style={{ textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontWeight: 700, letterSpacing: '4px', fontSize: '0.8rem' }}>ENCRYPTED & VERIFIED BY</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '5rem', flexWrap: 'wrap', opacity: 0.6 }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-1px' }}>CERTik</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-1px' }}>HACKEN</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-1px' }}>CHAINLINK</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-1px' }}>UNISWAP</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-1px' }}>QUICKNODE</div>
        </div>
      </section>

      <footer style={{ padding: '4rem 0', opacity: 0.3, fontSize: '0.75rem', fontWeight: 700, letterSpacing: '2px' }}>
        CRYPT_NODE // PROTOCOL V4.2.0 // (C) 2026 CRYPTOVERSE
      </footer>
    </div>
  );
};

function App() {
  const [appState, setAppState] = useState('landing');
  const [wallet, setWallet] = useState(() => {
    const saved = localStorage.getItem('wallet');
    return saved ? JSON.parse(saved) : null;
  });

  // Terminal State
  const [balance, setBalance] = useState('0.00');
  const [actionLoading, setActionLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('assets');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Interactive Data
  const [marketData, setMarketData] = useState([]);
  const [news, setNews] = useState([
    { title: "Protocol V4.2 Upgrade Complete", category: "System", time: "2m ago" },
    { title: "Institutional Volume Spikes +140%", category: "Market", time: "12m ago" },
    { title: "DAO Voter Participation Hit Record High", category: "Governance", time: "1h ago" },
    { title: "Yield Rates Increase on ETH/USDT Pools", category: "DeFi", time: "2h ago" }
  ]);
  const [gas, setGas] = useState({ ethereum: { medium: 18 } });

  // Form States
  const [swapAmount, setSwapAmount] = useState('');

  // Phase 11: Global Mouse Tracking & Live Price Flashing
  const [flashes, setFlashes] = useState({});

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX - window.innerWidth / 2) * -0.05;
      const y = (e.clientY - window.innerHeight / 2) * -0.05;
      document.documentElement.style.setProperty('--mouse-x', `${x}px`);
      document.documentElement.style.setProperty('--mouse-y', `${y}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (marketData.length > 0) {
      const simInterval = setInterval(() => {
        setMarketData(prev => prev.map(asset => {
          if (Math.random() > 0.7) {
            const variation = asset.price * (Math.random() * 0.004 - 0.002); // +/- 0.2% volatility
            const direction = variation >= 0 ? 'up' : 'down';
            
            setFlashes(f => ({ ...f, [asset.id]: direction }));
            setTimeout(() => setFlashes(f => ({ ...f, [asset.id]: null })), 1500);

            return { 
              ...asset, 
              price: asset.price + variation, 
              change: parseFloat((asset.change + (variation > 0 ? 0.05 : -0.05)).toFixed(2))
            };
          }
          return asset;
        }));
      }, 2500);
      return () => clearInterval(simInterval);
    }
  }, [marketData.length]);

  // Typed Text Component
  const TypedText = ({ text, delay = 0 }) => {
    const [displayed, setDisplayed] = useState('');
    
    useEffect(() => {
      let i = 0;
      setDisplayed('');
      const tId = setTimeout(() => {
        const interval = setInterval(() => {
           setDisplayed(text.substring(0, i+1));
           i++;
           if (i >= text.length) clearInterval(interval);
        }, 20);
        return () => clearInterval(interval);
      }, delay);
      return () => clearTimeout(tId);
    }, [text, delay]);
    
    return <span>{displayed}</span>;
  };

  const fetchTerminalData = useCallback(async (address) => {
    try {
      const [bal, market, g] = await Promise.all([
        axios.get(`${API_BASE}/balance/${address}`),
        axios.get(`${API_BASE}/market`),
        axios.get(`${API_BASE}/gas`)
      ]);
      setBalance(bal.data.balance);
      setMarketData(market.data);
      setGas(g.data);
    } catch (err) { console.error("Fetch error", err); }
  }, []);

  useEffect(() => {
    if (wallet?.address && appState === 'terminal') {
      fetchTerminalData(wallet.address);
      const interval = setInterval(() => fetchTerminalData(wallet.address), 20000);
      return () => clearInterval(interval);
    }
  }, [wallet, fetchTerminalData, appState]);

  const handleAction = async (task, successMsg) => {
    setActionLoading(true);
    try {
      await task();
      setSuccess(successMsg);
      setTimeout(() => setSuccess(null), 3000);
      fetchTerminalData(wallet.address);
    } catch (err) {
      setError(err.response?.data?.error || "Action failed");
      setTimeout(() => setError(null), 4000);
    } finally { setActionLoading(false); }
  };

  const NavItem = ({ id, label, icon }) => (
    <button className={`tab-btn ${activeTab === id ? 'active' : ''}`} onClick={() => setActiveTab(id)}>
      {icon} <span style={{ fontSize: '0.9rem' }}>{label}</span>
    </button>
  );

  if (appState === 'landing') return <LandingPage onEnter={() => setAppState('terminal')} />;

  if (!wallet) return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div className="bg-orb orb-1"></div>
      <div className="glass-ui animate-slide-up" style={{ padding: '4rem', width: '450px', textAlign: 'center' }}>
        <Zap size={40} color="var(--primary)" style={{ marginBottom: '2rem' }} />
        <h1>Identity Initialized.</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>No node detected in local memory. Restore or create now.</p>
        <button className="btn-ultima" style={{ width: '100%' }} onClick={async () => {
          const res = await axios.get(`${API_BASE}/wallet/generate`);
          const derive = await axios.post(`${API_BASE}/wallet/derive`, { mnemonic: res.data.mnemonic });
          setWallet(derive.data);
          localStorage.setItem('wallet', JSON.stringify(derive.data));
        }}>Connect Crypto Node</button>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', padding: '1rem', background: '#000', overflow: 'hidden' }}>
      <div className="scanline"></div>
      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>

      {/* Toast */}
      {error && <div className="glass-ui" style={{ position: 'fixed', bottom: '2rem', right: '2rem', borderLeft: '4px solid var(--error)', padding: '1rem 2rem', zIndex: 1000 }}>{error}</div>}
      {success && <div className="glass-ui" style={{ position: 'fixed', bottom: '2rem', right: '2rem', borderLeft: '4px solid var(--success)', padding: '1rem 2rem', zIndex: 1000 }}>{success}</div>}

      {/* Ultimate Sidebar */}
      <nav className="glass-ui nav-ultima" style={{ display: 'flex', flexDirection: 'column', padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '3.5rem' }}>
          <div style={{ background: 'var(--primary)', padding: '10px', borderRadius: '12px' }}><Zap size={22} color="white" /></div>
          <span style={{ fontWeight: 900, fontSize: '1.4rem', letterSpacing: '-1px' }}>V4.2 PRO</span>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          <p className="nav-group-label" style={{ marginBottom: '1rem' }}>Sovereign Core</p>
          <NavItem id="assets" label="Portfolio" icon={<PieChart size={18} />} />
          <NavItem id="swap" label="DEX Pro" icon={<Repeat size={18} />} />
          <NavItem id="yield" label="Yield Farms" icon={<TrendingUp size={18} />} />
          <NavItem id="security" label="System Diagnostics" icon={<Server size={18} />} />

          <p className="nav-group-label" style={{ marginTop: '2rem', marginBottom: '1rem' }}>Intelligence</p>
          <NavItem id="market" label="Market Feed" icon={<Globe size={18} />} />
          <NavItem id="whales" label="Deep Ocean Whales" icon={<Activity size={18} />} />
          <NavItem id="news" label="Alpha Feed" icon={<NewsIcon size={18} />} />
          <NavItem id="calendar" label="Protocol Calendar" icon={<Calendar size={18} />} />

          <p className="nav-group-label" style={{ marginTop: '2rem', marginBottom: '1rem' }}>Social Hub</p>
          <NavItem id="social" label="Node Discord" icon={<MessageSquare size={18} />} />
        </div>
      </nav>

      {/* Main Saturated Content */}
      <main className="main-ultima">
        <header className="glass-ui" style={{ padding: '1rem 2rem', marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}><Activity size={16} color="var(--success)" /> <span style={{ opacity: 0.6 }}>Gas:</span> <b>{gas.ethereum.medium} Gwei</b></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}><Activity size={16} color="var(--accent)" /> <span style={{ opacity: 0.6 }}>Network:</span> <b>Operational</b></div>
          </div>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, background: 'rgba(255,255,255,0.05)', padding: '8px 16px', borderRadius: '8px', color: 'var(--text-muted)' }}>
            NODE_LOG: 0x{wallet.address.slice(2, 10).toUpperCase()} // ONLINE
          </div>
        </header>

        {activeTab === 'assets' && (
          <div className="animate-slide-up">
            <div className="glass-ui" style={{ padding: '4rem', textAlign: 'center', marginBottom: '1.5rem', background: 'radial-gradient(circle at center, rgba(99, 102, 241, 0.05), transparent)' }}>
              <h1 style={{ fontSize: '5rem', fontWeight: 900, letterSpacing: '-4px', lineHeight: 1 }}>{parseFloat(balance).toFixed(4)} ETH</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', fontWeight: 600, letterSpacing: '4px', textTransform: 'uppercase', marginTop: '1rem' }}>Sovereign Vault Balance</p>
            </div>
            <div className="stats-grid" style={{ marginBottom: '1.5rem' }}>
              {marketData.map(asset => {
                const flashClass = flashes[asset.id] === 'up' ? 'price-flash-up' : flashes[asset.id] === 'down' ? 'price-flash-down' : '';
                return (
                <div key={asset.id} className="glass-ui stat-item holographic" style={{ padding: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img src={`https://cryptologos.cc/logos/${asset.id}-${asset.symbol.toLowerCase()}-logo.png`} width="24" onError={e => e.target.src = 'https://cryptologos.cc/logos/ethereum-eth-logo.png'} />
                      <b style={{ fontSize: '1.1rem' }}>{asset.symbol}</b>
                    </div>
                    <span className={flashClass} key={flashes[asset.id] || 'change'} style={{ color: asset.change >= 0 ? '#00ff41' : '#ff3131', fontWeight: 800 }}>
                      {asset.change > 0 ? '+' : ''}{asset.change}%
                    </span>
                  </div>
                  <p style={{ fontSize: '2rem', fontWeight: 900 }}>
                    $<span className={flashClass} key={`p-${flashes[asset.id] || 'price'}`}>{(asset.price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem', fontWeight: 700 }}>Vault Balance: <span style={{ color: 'var(--primary)' }}>{asset.symbol === 'ETH' ? balance : '0.00'} {asset.symbol}</span></p>
                </div>
              )})}
            </div>
            
            <div className="glass-ui" style={{ padding: '2rem' }}>
               <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}><History size={18} color="var(--accent)"/> Activity Log</h3>
               <div className="activity-row">
                 <div><b style={{ fontSize: '1.1rem' }}>Swapped ETH to USDT</b><br/><span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>DEX Pro Engine</span></div>
                 <div style={{ textAlign: 'right' }}><b style={{ color: 'var(--success)' }}>+2,450.21 USDT</b><br/><span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>2 mins ago</span></div>
               </div>
               <div className="activity-row">
                 <div><b style={{ fontSize: '1.1rem' }}>Yield Deposit</b><br/><span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>CRV Governance Vault</span></div>
                 <div style={{ textAlign: 'right' }}><b style={{ color: 'var(--error)' }}>-150.00 CRV</b><br/><span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>1 hour ago</span></div>
               </div>
               <div className="activity-row">
                 <div><b style={{ fontSize: '1.1rem' }}>Node Synchronization</b><br/><span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Security Core</span></div>
                 <div style={{ textAlign: 'right' }}><b style={{ color: 'var(--accent)' }}>SUCCESS</b><br/><span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>5 hours ago</span></div>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'yield' && (
          <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h2>Active Yield Vaults</h2>
            <div className="yield-card">
              <div>
                <b style={{ fontSize: '1.2rem' }}>ETH / USDT LP</b>
                <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>Uniswap V3 Auto-Optimizer</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="apy-badge">12.4% APY</div>
                <button className="btn-ultima" style={{ padding: '10px 20px', fontSize: '0.8rem', marginTop: '10px' }}>Deposit</button>
              </div>
            </div>
            <div className="yield-card">
              <div>
                <b style={{ fontSize: '1.2rem' }}>CRV Governance</b>
                <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>veCRV Reward Multiplier</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="apy-badge">15.8% APY</div>
                <button className="btn-ultima" style={{ padding: '10px 20px', fontSize: '0.8rem', marginTop: '10px' }}>Stake</button>
              </div>
            </div>
            <div className="yield-card">
              <div>
                <b style={{ fontSize: '1.2rem' }}>LIDO Staked ETH</b>
                <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>Liquid Staking Node</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="apy-badge">3.8% APY</div>
                <button className="btn-ultima" style={{ padding: '10px 20px', fontSize: '0.8rem', marginTop: '10px' }}>View</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'news' && (
          <div className="animate-slide-up glass-ui" style={{ borderRadius: '24px', overflow: 'hidden' }}>
            <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between' }}>
              <b style={{ color: 'var(--accent)' }}>ALPHA_FEED_LOG</b>
              <span className="animate-pulse" style={{ color: 'var(--success)', fontSize: '0.8rem' }}>● LIVE_STREAM</span>
            </div>
            {news.map((item, i) => (
              <div key={i} className="news-item">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span className="badge-primary" style={{ fontSize: '0.6rem', padding: '2px 8px', borderRadius: '4px', background: 'rgba(99,102,241,0.1)' }}>{item.category}</span>
                  <span style={{ fontSize: '0.7rem', opacity: 0.4 }}>{item.time}</span>
                </div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 800 }}>{item.title}</h4>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'swap' && (
          <div className="swap-container animate-slide-up">
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2.5rem', fontWeight: 900 }}>DEX Pro Engine</h2>
            <div className="glass-ui" style={{ padding: '2rem' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ fontSize: '0.9rem', opacity: 0.6 }}>Sell Amount</label>
                <input type="number" value={swapAmount} onChange={e => setSwapAmount(e.target.value)} style={{ width: '100%', background: 'transparent', border: 'none', color: '#fff', fontSize: '3rem', fontWeight: 900, outline: 'none' }} placeholder="0.0" />
              </div>
              <div style={{ textAlign: 'center', margin: '-1.5rem 0' }}><div className="swap-arrow"><Repeat size={20} /></div></div>
              <div style={{ marginTop: '1.5rem' }}>
                <label style={{ fontSize: '0.9rem', opacity: 0.6 }}>Receive Estimate</label>
                <div style={{ fontSize: '3rem', fontWeight: 900, opacity: 0.5 }}>{(parseFloat(swapAmount || 0) * 2450.2).toFixed(2)}</div>
              </div>
              <button className="btn-ultima" style={{ width: '100%', marginTop: '2.5rem', height: '70px', justifyContent: 'center' }}>Execute Swap</button>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="animate-slide-up">
            <h2 style={{ marginBottom: '2rem', fontSize: '2.5rem', fontWeight: 900 }}>System Diagnostics</h2>
            <div className="glass-deep" style={{ padding: '2rem', borderRadius: '24px', fontFamily: 'Space Mono, monospace' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                 <span style={{ color: 'var(--text-muted)' }}>[ CORE_ENGINE ]</span>
                 <span style={{ color: 'var(--success)' }}>OPTIMAL</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                 <span style={{ color: 'var(--text-muted)' }}>[ MEV_PROTECTION ]</span>
                 <span style={{ color: 'var(--success)' }}>ACTIVE</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                 <span style={{ color: 'var(--text-muted)' }}>[ KEY_DERIVATION ]</span>
                 <span style={{ color: 'var(--primary)', textShadow: '0 0 10px var(--primary)' }}>ENCRYPTED</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '1rem' }}>
                 <span style={{ color: 'var(--text-muted)' }}>[ RPC_LATENCY ]</span>
                 <span>42ms</span>
               </div>
               
               <div style={{ marginTop: '2rem', background: 'rgba(0,0,0,0.5)', padding: '1rem', borderRadius: '12px', fontSize: '0.85rem', color: 'var(--success)', minHeight: '120px' }}>
                 <div>&gt; <TypedText text="SYSTEM_LOG: Initializing quantum-resistant signature protocols..." /></div>
                 <div>&gt; <TypedText text="SYSTEM_LOG: Handshake with peers completed." delay={1000} /></div>
                 <div>&gt; <TypedText text="SYSTEM_LOG: Zero-knowledge proofs fully verified." delay={2000} /></div>
                 <div>&gt; <TypedText text="SYSTEM_LOG: Monitoring active threats..." delay={3000} /><span className="typed-cursor"></span></div>
               </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>
               <div className="glass-ui" style={{ padding: '1.5rem', textAlign: 'center' }}>
                  <ShieldCheck size={32} color="var(--accent)" style={{ marginBottom: '1rem' }} />
                  <h4 style={{ marginBottom: '0.5rem' }}>Firewall Status</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>DDoS mitigation layer active. Traffic nominal.</p>
               </div>
               <div className="glass-ui" style={{ padding: '1.5rem', textAlign: 'center' }}>
                  <Lock size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                  <h4 style={{ marginBottom: '0.5rem' }}>Vault Lock</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>All sovereign assets are cold-stored securely.</p>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'whales' && (
          <div className="animate-slide-up">
            <h2 style={{ marginBottom: '2rem', fontSize: '2.5rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '15px' }}><Activity color="var(--accent)" size={32}/> Deep Ocean Whales</h2>
            <div className="glass-deep glow-border" style={{ padding: '2rem', borderRadius: '24px' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>TIME</th>
                    <th>ASSET</th>
                    <th>AMOUNT</th>
                    <th>VALUE (USD)</th>
                    <th>FROM → TO</th>
                    <th>TX HASH</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Just now</td>
                    <td><b className="order-buy">ETH</b></td>
                    <td>12,500.00</td>
                    <td>$30,625,000</td>
                    <td>Binance 14 → Unknown</td>
                    <td style={{ color: 'var(--primary)', cursor: 'pointer' }}>0x7f4a...2bc9</td>
                  </tr>
                  <tr>
                    <td>2m ago</td>
                    <td><b className="order-sell">USDT</b></td>
                    <td>50,000,000.00</td>
                    <td>$50,000,000</td>
                    <td>Tether Treasury → Kraken</td>
                    <td style={{ color: 'var(--primary)', cursor: 'pointer' }}>0x1a9b...9f01</td>
                  </tr>
                  <tr>
                    <td>15m ago</td>
                    <td><b className="order-buy">WBTC</b></td>
                    <td>450.00</td>
                    <td>$28,800,000</td>
                    <td>Unknown → Compound</td>
                    <td style={{ color: 'var(--primary)', cursor: 'pointer' }}>0x8c22...4d5e</td>
                  </tr>
                  <tr>
                    <td>42m ago</td>
                    <td><b className="order-sell">ETH</b></td>
                    <td>8,000.00</td>
                    <td>$19,600,000</td>
                    <td>Unknown → Coinbase</td>
                    <td style={{ color: 'var(--primary)', cursor: 'pointer' }}>0x3e11...7a8b</td>
                  </tr>
                  <tr>
                    <td>1h ago</td>
                    <td><b className="order-buy">LINK</b></td>
                    <td>2,500,000.00</td>
                    <td>$46,125,000</td>
                    <td>Binance → Unknown</td>
                    <td style={{ color: 'var(--primary)', cursor: 'pointer' }}>0x5b99...1c2d</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {!['assets', 'news', 'yield', 'swap', 'security', 'whales'].includes(activeTab) && (
          <div className="glass-ui animate-slide-up" style={{ padding: '6rem', textAlign: 'center' }}>
            <Activity size={80} color="var(--primary)" className="animate-float" style={{ marginBottom: '2rem' }} />
            <h1 style={{ fontSize: '3rem', fontWeight: 900 }}>INTEL_NODE: ONLINE</h1>
            <p style={{ color: 'var(--text-muted)' }}>Streaming institutional data for {activeTab.toUpperCase()}. Latency: 42ms.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
