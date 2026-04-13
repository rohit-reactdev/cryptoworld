import React from "react"
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [crypto, setCrypto] = useState([]);
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [showDropdown, setShowDropdown] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    axios.get("https://api.coingecko.com/api/v3/coins/list")
      .then((response) => setCrypto(response.data))
      .catch((error) => console.log(error))
      .finally(() => setLoading(false))
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 400)
    return () => clearTimeout(timer)
  }, [query]);

  const result = debouncedQuery
    ? crypto.filter((coin) =>
        coin.name.toLowerCase().includes(debouncedQuery.toLowerCase())
      )
    : [];

  function handleClick() {
    if (query) navigate(`/crypto/${query}`)
  }

  const handleSelect = (coin) => {
    setQuery(coin.id);
    setShowDropdown(false);
  };

  return (
    <div className="min-h-screen bg-[#080b14] text-white font-mono flex flex-col items-center justify-center relative overflow-hidden px-6">

      {/* Background glow blobs */}
      <div className="fixed top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/8 rounded-full blur-3xl pointer-events-none" />

      {/* Grid overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      {/* Hero Text */}
      <div className="relative text-center max-w-2xl mb-14">
        <p className="text-xs tracking-[0.4em] text-indigo-400 uppercase mb-4">
          Decentralized Finance
        </p>

        <h1 className="text-6xl font-bold tracking-tight mb-2 leading-tight">
          Crypto
          <span className="relative ml-3">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              World
            </span>
            <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-indigo-500/0 via-indigo-500/60 to-indigo-500/0" />
          </span>
        </h1>

        <p className="mt-8 text-sm text-white/40 leading-relaxed font-sans">
          Cryptocurrency is a decentralized digital currency that enables peer-to-peer
          transactions without banks — powering innovations like DeFi and NFTs.
        </p>
      </div>

      {/* Search Box */}
      <div className="relative w-full max-w-xl">

        {/* Input row */}
        <div className="flex items-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden focus-within:border-indigo-500/50 focus-within:bg-white/8 transition-all duration-300">

          {/* Search icon */}
          <span className="pl-5 text-white/30 text-lg select-none">⌕</span>

          <input
            type="text"
            value={query}
            placeholder="Search coin..."
            onChange={(e) => {
              setQuery(e.target.value);
              setShowDropdown(true);
            }}
            onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
            onFocus={() => setShowDropdown(true)}
            className="flex-1 bg-transparent px-4 py-4 text-sm text-white placeholder-white/25 focus:outline-none tracking-wide"
          />

          <button
            onClick={handleClick}
            className="m-1.5 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white text-xs tracking-widest uppercase font-semibold transition-all duration-200"
          >
            Search
          </button>
        </div>

        {/* Dropdown */}
        {showDropdown && query && (
          <div className="absolute top-full left-0 right-0 mt-2 rounded-2xl border border-white/10 bg-[#0d1120]/95 backdrop-blur-md overflow-hidden shadow-2xl shadow-black/50 z-10 max-h-52 overflow-y-auto">

            {loading && (
              <p className="px-5 py-4 text-xs text-white/40 tracking-widest uppercase">
                Loading...
              </p>
            )}

            {!loading && result.length === 0 && (
              <p className="px-5 py-4 text-xs text-white/40 tracking-widest uppercase">
                No results found
              </p>
            )}

            {result.slice(0, 15).map((coin, i) => (
              <div
                key={coin.id}
                onClick={() => handleSelect(coin)}
                className="group flex items-center justify-between px-5 py-3 cursor-pointer hover:bg-indigo-500/10 transition-colors duration-150 border-b border-white/5 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs text-white/20 w-5 text-right">{i + 1}</span>
                  <span className="text-sm text-white/80 group-hover:text-white transition-colors">
                    {coin.name}
                  </span>
                </div>
                <span className="text-xs text-white/25 uppercase tracking-widest group-hover:text-indigo-400 transition-colors">
                  {coin.symbol}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Hint text */}
      <p className="mt-6 text-xs text-white/20 tracking-widest">
        Search by coin name · Select to explore
      </p>

    </div>
  );
}

export default Dashboard;