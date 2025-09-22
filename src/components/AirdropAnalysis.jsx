import React, { useState } from 'react'
import ProjectScoreBadge from './ProjectScoreBadge'
import ProgressBar from './ProgressBar'
import { Search, Filter, TrendingUp, TrendingDown, Minus } from 'lucide-react'

const AirdropAnalysis = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const airdrops = [
    {
      id: 1,
      name: 'Zara AI Protocol',
      score: 85,
      blockchain: 'Ethereum',
      status: 'Active',
      expectedValue: '$2,450',
      roi: '+340%',
      trend: 'up',
      participants: '125K',
      endDate: '2024-02-15',
      description: 'AI-powered DeFi protocol with strong tokenomics and experienced team.',
      scoreBreakdown: {
        tokenomics: 90,
        team: 85,
        community: 80,
        technology: 88
      },
      historicalData: [
        { metric: 'Token Price (30d)', value: '+23%', trend: 'up' },
        { metric: 'Trading Volume', value: '$2.3M', trend: 'up' },
        { metric: 'Market Cap', value: '$150M', trend: 'up' },
        { metric: 'Holders', value: '89K', trend: 'up' }
      ]
    },
    {
      id: 2,
      name: 'Base Layer Finance',
      score: 78,
      blockchain: 'Base',
      status: 'Active',
      expectedValue: '$1,850',
      roi: '+275%',
      trend: 'up',
      participants: '89K',
      endDate: '2024-02-10',
      description: 'Innovative lending protocol built on Base with cross-chain capabilities.',
      scoreBreakdown: {
        tokenomics: 80,
        team: 78,
        community: 75,
        technology: 80
      },
      historicalData: [
        { metric: 'Token Price (30d)', value: '+18%', trend: 'up' },
        { metric: 'Trading Volume', value: '$1.8M', trend: 'up' },
        { metric: 'Market Cap', value: '$95M', trend: 'stable' },
        { metric: 'Holders', value: '67K', trend: 'up' }
      ]
    },
    {
      id: 3,
      name: 'Optimism DeFi Hub',
      score: 72,
      blockchain: 'Optimism',
      status: 'Upcoming',
      expectedValue: '$1,200',
      roi: '+198%',
      trend: 'stable',
      participants: '67K',
      endDate: '2024-02-20',
      description: 'Cross-chain DeFi aggregator focusing on yield optimization.',
      scoreBreakdown: {
        tokenomics: 75,
        team: 70,
        community: 68,
        technology: 76
      },
      historicalData: [
        { metric: 'Token Price (30d)', value: '+5%', trend: 'stable' },
        { metric: 'Trading Volume', value: '$1.2M', trend: 'down' },
        { metric: 'Market Cap', value: '$78M', trend: 'stable' },
        { metric: 'Holders', value: '45K', trend: 'up' }
      ]
    }
  ]

  const filteredAirdrops = airdrops.filter(airdrop => {
    const matchesSearch = airdrop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         airdrop.blockchain.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = selectedFilter === 'all' || airdrop.status.toLowerCase() === selectedFilter
    return matchesSearch && matchesFilter
  })

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-accent" />
      case 'down': return <TrendingDown className="w-4 h-4 text-red-400" />
      default: return <Minus className="w-4 h-4 text-text-secondary" />
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-4">Airdrop Analysis</h1>
        <p className="text-text-secondary">
          Deep dive into airdrop opportunities with historical performance data and project scoring.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
          <input
            type="text"
            placeholder="Search projects or blockchains..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface border border-bg rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-text-secondary" />
          <select
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value)}
            className="bg-surface border border-bg rounded-md px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/50"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="upcoming">Upcoming</option>
            <option value="ended">Ended</option>
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-6">
        {filteredAirdrops.map((airdrop) => (
          <div key={airdrop.id} className="bg-surface rounded-lg p-6 shadow-card">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Info */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-text-primary mb-1">{airdrop.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-text-secondary">
                      <span>{airdrop.blockchain}</span>
                      <span>•</span>
                      <span className={`px-2 py-1 rounded text-xs ${
                        airdrop.status === 'Active' ? 'bg-accent/20 text-accent' :
                        airdrop.status === 'Upcoming' ? 'bg-primary/20 text-primary' :
                        'bg-text-secondary/20 text-text-secondary'
                      }`}>
                        {airdrop.status}
                      </span>
                    </div>
                  </div>
                  <ProjectScoreBadge score={airdrop.score} />
                </div>

                <p className="text-text-secondary">{airdrop.description}</p>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <p className="text-xs text-text-secondary">Expected Value</p>
                    <p className="text-lg font-semibold text-text-primary">{airdrop.expectedValue}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div>
                      <p className="text-xs text-text-secondary">ROI</p>
                      <p className="text-lg font-semibold text-accent">{airdrop.roi}</p>
                    </div>
                    {getTrendIcon(airdrop.trend)}
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary">Participants</p>
                    <p className="text-lg font-semibold text-text-primary">{airdrop.participants}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary">End Date</p>
                    <p className="text-lg font-semibold text-text-primary">{airdrop.endDate}</p>
                  </div>
                </div>

                {/* Score Breakdown */}
                <div className="bg-bg/50 rounded-md p-4">
                  <h4 className="text-sm font-semibold text-text-primary mb-3">Score Breakdown</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(airdrop.scoreBreakdown).map(([category, score]) => (
                      <div key={category}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs text-text-secondary capitalize">{category}</span>
                          <span className="text-xs font-semibold text-text-primary">{score}/100</span>
                        </div>
                        <ProgressBar progress={score} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Historical Data */}
              <div className="bg-bg/50 rounded-md p-4">
                <h4 className="text-sm font-semibold text-text-primary mb-3">Historical Performance</h4>
                <div className="space-y-3">
                  {airdrop.historicalData.map((data, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-xs text-text-secondary">{data.metric}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-semibold text-text-primary">{data.value}</span>
                        {getTrendIcon(data.trend)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredAirdrops.length === 0 && (
        <div className="text-center py-12">
          <p className="text-text-secondary">No airdrops found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}

export default AirdropAnalysis