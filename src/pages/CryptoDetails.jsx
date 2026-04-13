import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, BarElement, LineElement, Title, Tooltip, Legend);

const tabs = [
  { key: 'details',   label: 'Overview' },
  { key: 'market',    label: 'Market Data' },
  { key: 'change',    label: 'USD Change %' },
  { key: 'changeInr', label: 'INR Change %' },
  { key: 'links',     label: 'Links' },
]

const StatCard = ({ title, inr, usd }) => (
  <div className="relative group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 hover:border-indigo-500/50 hover:bg-white/10 transition-all duration-300">
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <p className="text-xs font-semibold tracking-widest text-indigo-400 uppercase mb-3">{title}</p>
    <p className="text-sm text-white/70 mb-1">
      <span className="text-white/40 mr-1">₹</span>
      {inr?.toLocaleString('en-IN')}
    </p>
    <p className="text-sm text-white/70">
      <span className="text-white/40 mr-1">$</span>
      {usd?.toLocaleString('en-US')}
    </p>
  </div>
)

const chartOptions = (title, coinName) => ({
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
      labels: { color: 'rgba(255,255,255,0.6)', font: { family: 'monospace' } }
    },
    title: {
      display: true,
      text: `${coinName} — ${title}`,
      color: 'rgba(255,255,255,0.8)',
      font: { size: 14, family: 'monospace' }
    },
    tooltip: {
      backgroundColor: 'rgba(15,15,30,0.9)',
      borderColor: 'rgba(99,102,241,0.4)',
      borderWidth: 1,
      titleColor: '#a5b4fc',
      bodyColor: '#e2e8f0',
    }
  },
  scales: {
    x: {
      ticks: { color: 'rgba(255,255,255,0.5)', font: { family: 'monospace' } },
      grid: { color: 'rgba(255,255,255,0.05)' }
    },
    y: {
      ticks: {
        color: 'rgba(255,255,255,0.5)',
        font: { family: 'monospace' },
        callback: (v) => v.toFixed(2) + '%'
      },
      grid: { color: 'rgba(255,255,255,0.05)' }
    }
  }
})

function CryptoDetails() {
  const { id } = useParams()
  const [coinData, setCoinData] = useState(null)
  const [activeTab, setActiveTab] = useState('details')

  useEffect(() => {
    axios.get(`https://api.coingecko.com/api/v3/coins/${id}`)
      .then((res) => setCoinData(res.data))
      .catch((err) => console.log(err))
  }, [id])

  if (!coinData) return (
    <div className="min-h-screen bg-[#080b14] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
        <p className="text-indigo-300 font-mono text-sm tracking-widest uppercase">Loading coin data...</p>
      </div>
    </div>
  )

  const md = coinData.market_data
  const priceUSD = md.current_price?.usd
  const change24h = md.price_change_percentage_24h
  const isPositive = change24h >= 0

  const lineData = {
    labels: ['24h', '7d', '14d', '30d', '60d', '1y'],
    datasets: [{
      label: 'Price Change % (USD)',
      data: [
        md.price_change_percentage_24h_in_currency?.usd,
        md.price_change_percentage_7d_in_currency?.usd,
        md.price_change_percentage_14d_in_currency?.usd,
        md.price_change_percentage_30d_in_currency?.usd,
        md.price_change_percentage_60d_in_currency?.usd,
        md.price_change_percentage_1y_in_currency?.usd,
      ],
      borderColor: 'rgba(99, 102, 241, 1)',
      backgroundColor: 'rgba(99, 102, 241, 0.15)',
      tension: 0.4,
      pointRadius: 5,
      pointBackgroundColor: 'rgba(99,102,241,1)',
      fill: true,
    }]
  }

  const barData = {
    labels: ['24h', '7d', '14d', '30d', '60d', '1y'],
    datasets: [{
      label: 'Market Change % (INR)',
      data: [
        md.price_change_percentage_24h_in_currency?.inr,
        md.price_change_percentage_7d_in_currency?.inr,
        md.price_change_percentage_14d_in_currency?.inr,
        md.price_change_percentage_30d_in_currency?.inr,
        md.price_change_percentage_60d_in_currency?.inr,
        md.price_change_percentage_1y_in_currency?.inr,
      ],
      backgroundColor: [
        'rgba(239,68,68,0.3)', 'rgba(249,115,22,0.3)', 'rgba(234,179,8,0.3)',
        'rgba(34,197,94,0.3)', 'rgba(59,130,246,0.3)', 'rgba(168,85,247,0.3)',
      ],
      borderColor: [
        'rgb(239,68,68)', 'rgb(249,115,22)', 'rgb(234,179,8)',
        'rgb(34,197,94)', 'rgb(59,130,246)', 'rgb(168,85,247)',
      ],
      borderWidth: 1,
      borderRadius: 6,
    }]
  }

  return (
    <div className="min-h-screen bg-[#080b14] text-white font-mono">

      {/* Background glow blobs */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Header */}
      <div className="relative border-b border-white/10 bg-white/[0.02] backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-8 py-10 flex items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-md scale-125" />
              <img
                src={coinData.image?.large}
                className="relative h-20 w-20 rounded-full border border-white/20"
                alt={coinData.name}
              />
            </div>
            <div>
              <p className="text-xs tracking-widest text-indigo-400 uppercase mb-1">Cryptocurrency</p>
              <h1 className="text-4xl font-bold tracking-tight">{coinData.name}</h1>
              <span className="inline-block mt-1 text-xs px-3 py-1 rounded-full border border-white/20 bg-white/5 text-white/60 uppercase tracking-widest">
                {coinData.symbol}
              </span>
            </div>
          </div>

          {/* Live Price */}
          <div className="text-right">
            <p className="text-xs tracking-widest text-white/40 uppercase mb-1">Current Price</p>
            <p className="text-3xl font-bold">${priceUSD?.toLocaleString('en-US')}</p>
            <p className={`text-sm mt-1 font-semibold ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
              {isPositive ? '▲' : '▼'} {Math.abs(change24h)?.toFixed(2)}% (24h)
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-6xl mx-auto px-8 flex gap-1 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`relative px-5 py-3 text-xs tracking-widest uppercase transition-all duration-200 whitespace-nowrap
                ${activeTab === tab.key
                  ? 'text-indigo-300'
                  : 'text-white/40 hover:text-white/70'
                }`}
            >
              {tab.label}
              {activeTab === tab.key && (
                <span className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-6xl mx-auto px-8 py-12">

        {/* DETAILS TAB */}
        {activeTab === 'details' && (
          <div className="space-y-8">
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs text-indigo-400 tracking-widest uppercase mb-2">Market Cap Rank</p>
                <p className="text-3xl font-bold">#{coinData.market_cap_rank}</p>
              </div>
              {/* <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs text-indigo-400 tracking-widest uppercase mb-2">Coingecko Score</p>
                <p className="text-3xl font-bold">{coinData.coingecko_score}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs text-indigo-400 tracking-widest uppercase mb-2">Community Score</p>
                <p className="text-3xl font-bold">{coinData.community_score}</p>
              </div> */}
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8">
              <p className="text-xs tracking-widest text-indigo-400 uppercase mb-4">About {coinData.name}</p>
              <p
                className="text-sm text-white/60 leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: coinData.description?.en?.split('. ').slice(0, 5).join('. ') + '.'
                }}
              />
            </div>
          </div>
        )}

        {/* MARKET TAB */}
        {activeTab === 'market' && (
          <div className="grid grid-cols-2 gap-4">
            <StatCard title="Market Cap" inr={md.market_cap?.inr} usd={md.market_cap?.usd} />
            <StatCard title="Total Volume" inr={md.total_volume?.inr} usd={md.total_volume?.usd} />
            <StatCard title="High 24h" inr={md.high_24h?.inr} usd={md.high_24h?.usd} />
            <StatCard title="Low 24h" inr={md.low_24h?.inr} usd={md.low_24h?.usd} />
          </div>
        )}

        {/* USD CHANGE CHART */}
        {activeTab === 'change' && (
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8">
            <p className="text-xs tracking-widest text-indigo-400 uppercase mb-6">Price Change % — USD</p>
            <Line data={lineData} options={chartOptions('Price Change % USD', coinData.name)} />
          </div>
        )}

        {/* INR CHANGE CHART */}
        {activeTab === 'changeInr' && (
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8">
            <p className="text-xs tracking-widest text-indigo-400 uppercase mb-6">Price Change % — INR</p>
            <Bar data={barData} options={chartOptions('Price Change % INR', coinData.name)} />
          </div>
        )}

        {/* LINKS TAB */}
        {activeTab === 'links' && (
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Homepage', href: coinData.links?.homepage?.[0], icon: '🌐' },
              { label: 'Blockchain', href: coinData.links?.blockchain_site?.[0], icon: '⛓️' },
              { label: 'Twitter', href: `https://twitter.com/${coinData.links?.twitter_screen_name}`, icon: '𝕏' },
              { label: 'Facebook', href: `https://facebook.com/${coinData.links?.facebook_username}`, icon: 'f' },
            ].filter(l => l.href).map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 hover:border-indigo-500/50 hover:bg-white/10 transition-all duration-300"
              >
                <span className="text-2xl w-10 h-10 flex items-center justify-center rounded-xl bg-white/10">
                  {link.icon}
                </span>
                <div>
                  <p className="text-xs text-white/40 tracking-widest uppercase">Visit</p>
                  <p className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                    {link.label} ↗
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default CryptoDetails