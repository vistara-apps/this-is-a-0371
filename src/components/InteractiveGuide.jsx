import React, { useState } from 'react'
import { ChevronDown, ChevronRight, Lightbulb, CheckCircle } from 'lucide-react'

const InteractiveGuide = ({ title, icon: Icon, steps, tips, variant = 'default' }) => {
  const [isExpanded, setIsExpanded] = useState(true)
  const [completedSteps, setCompletedSteps] = useState(new Set())

  const toggleStep = (stepIndex) => {
    setCompletedSteps(prev => {
      const newSet = new Set(prev)
      if (newSet.has(stepIndex)) {
        newSet.delete(stepIndex)
      } else {
        newSet.add(stepIndex)
      }
      return newSet
    })
  }

  const progress = Math.round((completedSteps.size / steps.length) * 100)

  return (
    <div className="border border-bg rounded-lg overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 bg-bg/30 hover:bg-bg/50 transition-colors duration-200"
      >
        <div className="flex items-center space-x-3">
          <Icon className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
          <div className="text-sm text-text-secondary">
            {completedSteps.size}/{steps.length} completed
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-16 bg-bg rounded-full h-2">
            <div
              className="h-2 rounded-full bg-accent transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          {isExpanded ? (
            <ChevronDown className="w-5 h-5 text-text-secondary" />
          ) : (
            <ChevronRight className="w-5 h-5 text-text-secondary" />
          )}
        </div>
      </button>

      {/* Content */}
      {isExpanded && (
        <div className="p-4 space-y-4">
          {/* Steps */}
          <div className="space-y-3">
            {steps.map((step, index) => {
              const isCompleted = completedSteps.has(index)
              
              return (
                <div
                  key={index}
                  className={`flex items-start space-x-3 p-3 rounded-md border transition-all duration-200 ${
                    isCompleted 
                      ? 'border-accent/30 bg-accent/5' 
                      : 'border-surface/50 hover:border-surface'
                  }`}
                >
                  <button
                    onClick={() => toggleStep(index)}
                    className="flex-shrink-0 mt-0.5"
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-5 h-5 text-accent" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-text-secondary hover:border-accent transition-colors duration-200 flex items-center justify-center">
                        <span className="text-xs font-semibold text-text-secondary">
                          {index + 1}
                        </span>
                      </div>
                    )}
                  </button>
                  <div className="flex-1">
                    <p className={`text-sm ${
                      isCompleted ? 'text-accent line-through' : 'text-text-primary'
                    }`}>
                      {step}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Tips */}
          {tips && (
            <div className="bg-primary/10 border border-primary/20 rounded-md p-4">
              <div className="flex items-start space-x-2">
                <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-primary mb-1">Pro Tip</h4>
                  <p className="text-sm text-text-secondary">{tips}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default InteractiveGuide