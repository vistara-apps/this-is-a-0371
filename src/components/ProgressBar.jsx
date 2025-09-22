import React from 'react'

const ProgressBar = ({ progress, variant = 'default' }) => {
  const isAnimated = variant === 'animated'
  
  return (
    <div className="w-full bg-bg rounded-full h-2">
      <div
        className={`h-2 rounded-full transition-all duration-500 ease-out ${
          isAnimated ? 'animate-pulse' : ''
        } ${
          progress >= 80 ? 'bg-accent' : progress >= 50 ? 'bg-primary' : 'bg-red-500'
        }`}
        style={{ width: `${Math.min(progress, 100)}%` }}
      ></div>
    </div>
  )
}

export default ProgressBar