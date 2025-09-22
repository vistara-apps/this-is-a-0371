import React from 'react'
import DashboardCard from './DashboardCard'
import ProjectScoreBadge from './ProjectScoreBadge'
import ProgressBar from './ProgressBar'
import { TrendingUp, Target, Clock, DollarSign } from 'lucide-react'

const Dashboard = () => {
  const recentAirdrops = [
    {
      id: 1,
      name: 'Zara AI Protocol',
      score: 85,
      expectedValue: '$2,450',
      timeRemaining: '12 days',
      progress: 75,
      blockchain: 'Ethereum',
      description: 'AI-powered DeFi protocol with strong fundamentals',
      eligibilityCriteria: ['Hold 1+ ETH', 'Use protocol 3+ times', 'Join Discord'],
      historicalData: {
        avgReturn: '340%',
        successRate: '89%',
        participantCount: '125K'
      }
    },
    {
      id: 2,
      name: 'Base Layer Finance',
      score: 78,
      expectedValue: '$1,850',
      timeRemaining: '8 days',
      progress: 60,
      blockchain: 'Base',
      description: 'Next-gen lending protocol on Base network',
      eligibilityCriteria: ['Bridge to Base', 'Provide liquidity', 'Complete tasks'],
      historicalData: {
        avgReturn: '275%',
        successRate: '82%',
        participantCount: '89K'
      }
    },
    {
      id: 3,
      name: 'Optimism DeFi Hub',
      score: 72,
      expectedValue: '$1,200',
      timeRemaining: '15 days',
      progress: 45,
      blockchain: 'Optimism',
      description: 'Cross-chain DeFi aggregator with innovative features',
      eligibilityCriteria: ['Use Optimism bridge', 'Stake tokens', 'Refer friends'],
      historicalData: {
        avgReturn: '198%',
        successRate: '76%',
        participantCount: '67K'
      }
    }
  ]

  const stats = [
    { name: 'Active Opportunities', value: '24', icon: Target, color: 'text-accent' },
    { name: 'Total Expected Value', value: '$8.2K', icon: DollarSign, color: 'text-primary' },
    { name: 'Avg Success Rate', value: '82%', icon: TrendingUp, color: 'text-accent' },
    { name: 'Days to Next Drop', value: '8', icon: Clock, color: 'text-primary' }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Navigate the Crypto Airdrop Landscape
        </h1>
        <p className="text-lg text-text-secondary max-w-3xl mx-auto">
          Data-driven insights to maximize your airdrop returns. Analyze historical performance, 
          score projects, and never miss a profitable opportunity.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="bg-surface rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-secondary text-sm font-medium">{stat.name}</p>
                  <p className="text-3xl font-bold text-text-primary mt-1">{stat.value}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Top Opportunities */}
      <div>
        <h2 className="text-2xl font-semibold text-text-primary mb-6">Top Airdrop Opportunities</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {recentAirdrops.map((airdrop) => (
            <DashboardCard key={airdrop.id} airdrop={airdrop} variant="featured" />
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Recent Activity</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-bg">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-text-primary">Completed Zara AI Protocol tasks</span>
            </div>
            <span className="text-text-secondary text-sm">2 hours ago</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-bg">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-text-primary">Base Layer Finance score updated</span>
            </div>
            <span className="text-text-secondary text-sm">5 hours ago</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-text-primary">New airdrop opportunity detected</span>
            </div>
            <span className="text-text-secondary text-sm">1 day ago</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard