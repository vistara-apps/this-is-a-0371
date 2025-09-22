import React from 'react'
import ProjectScoreBadge from './ProjectScoreBadge'
import ProgressBar from './ProgressBar'
import { ExternalLink, Clock, DollarSign, Users } from 'lucide-react'

const DashboardCard = ({ airdrop, variant = 'default' }) => {
  const isHighlighted = variant === 'featured' || variant === 'highlighted'

  return (
    <div className={`bg-surface rounded-lg p-6 shadow-card transition-all duration-300 hover:shadow-modal ${
      isHighlighted ? 'ring-1 ring-accent/20' : ''
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-text-primary mb-1">{airdrop.name}</h3>
          <p className="text-sm text-text-secondary">{airdrop.blockchain}</p>
        </div>
        <ProjectScoreBadge score={airdrop.score} />
      </div>

      {/* Description */}
      <p className="text-text-secondary text-sm mb-4 line-clamp-2">{airdrop.description}</p>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2">
          <DollarSign className="w-4 h-4 text-accent" />
          <div>
            <p className="text-xs text-text-secondary">Expected Value</p>
            <p className="text-sm font-semibold text-text-primary">{airdrop.expectedValue}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-primary" />
          <div>
            <p className="text-xs text-text-secondary">Time Remaining</p>
            <p className="text-sm font-semibold text-text-primary">{airdrop.timeRemaining}</p>
          </div>
        </div>
      </div>

      {/* Historical Performance */}
      <div className="bg-bg/50 rounded-md p-3 mb-4">
        <p className="text-xs font-medium text-text-secondary mb-2">Historical Performance</p>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-xs text-text-secondary">Avg Return</p>
            <p className="text-sm font-semibold text-accent">{airdrop.historicalData.avgReturn}</p>
          </div>
          <div>
            <p className="text-xs text-text-secondary">Success Rate</p>
            <p className="text-sm font-semibold text-primary">{airdrop.historicalData.successRate}</p>
          </div>
          <div>
            <p className="text-xs text-text-secondary">Participants</p>
            <p className="text-sm font-semibold text-text-primary">{airdrop.historicalData.participantCount}</p>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-secondary">Progress</span>
          <span className="text-sm font-semibold text-text-primary">{airdrop.progress}%</span>
        </div>
        <ProgressBar progress={airdrop.progress} variant="default" />
      </div>

      {/* Eligibility Criteria */}
      <div className="mb-4">
        <p className="text-xs font-medium text-text-secondary mb-2">Eligibility Criteria</p>
        <div className="space-y-1">
          {airdrop.eligibilityCriteria.slice(0, 2).map((criteria, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
              <span className="text-xs text-text-secondary">{criteria}</span>
            </div>
          ))}
          {airdrop.eligibilityCriteria.length > 2 && (
            <p className="text-xs text-primary cursor-pointer hover:underline">
              +{airdrop.eligibilityCriteria.length - 2} more
            </p>
          )}
        </div>
      </div>

      {/* Action Button */}
      <button className="w-full bg-accent hover:bg-accent/90 text-bg font-medium py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center space-x-2">
        <span>View Details</span>
        <ExternalLink className="w-4 h-4" />
      </button>
    </div>
  )
}

export default DashboardCard