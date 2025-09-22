import React from 'react'

const ProjectScoreBadge = ({ score, variant = 'default' }) => {
  const getScoreVariant = (score) => {
    if (score >= 80) return 'high'
    if (score >= 60) return 'medium'
    return 'low'
  }

  const scoreVariant = variant === 'default' ? getScoreVariant(score) : variant
  
  const variants = {
    high: {
      bg: 'bg-accent/20',
      text: 'text-accent',
      border: 'border-accent/30'
    },
    medium: {
      bg: 'bg-primary/20',
      text: 'text-primary',
      border: 'border-primary/30'
    },
    low: {
      bg: 'bg-red-500/20',
      text: 'text-red-400',
      border: 'border-red-500/30'
    }
  }

  const styles = variants[scoreVariant]

  return (
    <div className={`inline-flex items-center px-3 py-1 rounded-full border ${styles.bg} ${styles.border}`}>
      <span className={`text-sm font-semibold ${styles.text}`}>
        {score}
      </span>
      <span className="text-xs text-text-secondary ml-1">/100</span>
    </div>
  )
}

export default ProjectScoreBadge