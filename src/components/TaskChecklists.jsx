import React, { useState } from 'react'
import { CheckSquare, Square, ExternalLink, Clock, Users, DollarSign } from 'lucide-react'

const TaskChecklists = () => {
  const [completedTasks, setCompletedTasks] = useState(new Set())

  const airdrops = [
    {
      id: 1,
      name: 'Zara AI Protocol',
      score: 85,
      expectedValue: '$2,450',
      timeRemaining: '12 days',
      totalTasks: 8,
      tasks: [
        {
          id: 't1-1',
          title: 'Connect Wallet',
          description: 'Connect your Ethereum wallet to the platform',
          type: 'basic',
          points: 100,
          timeEstimate: '2 min',
          link: 'https://app.zaraai.com/connect',
          completed: false
        },
        {
          id: 't1-2',
          title: 'Complete KYC',
          description: 'Verify your identity to unlock full access',
          type: 'verification',
          points: 200,
          timeEstimate: '10 min',
          link: 'https://app.zaraai.com/kyc',
          completed: false
        },
        {
          id: 't1-3',
          title: 'Make First Trade',
          description: 'Execute your first trade on the platform (min $10)',
          type: 'interaction',
          points: 500,
          timeEstimate: '5 min',
          link: 'https://app.zaraai.com/trade',
          completed: false
        },
        {
          id: 't1-4',
          title: 'Follow on Twitter',
          description: 'Follow @ZaraAI on Twitter and retweet announcement',
          type: 'social',
          points: 50,
          timeEstimate: '1 min',
          link: 'https://twitter.com/ZaraAI',
          completed: false
        },
        {
          id: 't1-5',
          title: 'Join Discord',
          description: 'Join the official Discord server and verify',
          type: 'social',
          points: 50,
          timeEstimate: '3 min',
          link: 'https://discord.gg/zaraai',
          completed: false
        },
        {
          id: 't1-6',
          title: 'Provide Liquidity',
          description: 'Add liquidity to ETH/ZARA pool (min $50)',
          type: 'defi',
          points: 1000,
          timeEstimate: '10 min',
          link: 'https://app.zaraai.com/liquidity',
          completed: false
        },
        {
          id: 't1-7',
          title: 'Refer Friends',
          description: 'Invite 3 friends who complete basic tasks',
          type: 'referral',
          points: 300,
          timeEstimate: '15 min',
          link: 'https://app.zaraai.com/referral',
          completed: false
        },
        {
          id: 't1-8',
          title: 'Hold for 30 Days',
          description: 'Maintain minimum balance for 30 consecutive days',
          type: 'holding',
          points: 800,
          timeEstimate: '30 days',
          link: null,
          completed: false
        }
      ]
    },
    {
      id: 2,
      name: 'Base Layer Finance',
      score: 78,
      expectedValue: '$1,850',
      timeRemaining: '8 days',
      totalTasks: 6,
      tasks: [
        {
          id: 't2-1',
          title: 'Bridge to Base',
          description: 'Bridge at least 0.1 ETH to Base network',
          type: 'bridge',
          points: 300,
          timeEstimate: '5 min',
          link: 'https://bridge.base.org',
          completed: false
        },
        {
          id: 't2-2',
          title: 'Create Account',
          description: 'Sign up and verify email on Base Layer',
          type: 'basic',
          points: 100,
          timeEstimate: '3 min',
          link: 'https://app.baselayer.fi/signup',
          completed: false
        },
        {
          id: 't2-3',
          title: 'Deposit Funds',
          description: 'Deposit minimum $100 into lending pool',
          type: 'defi',
          points: 500,
          timeEstimate: '5 min',
          link: 'https://app.baselayer.fi/lend',
          completed: false
        },
        {
          id: 't2-4',
          title: 'Borrow Assets',
          description: 'Take out a loan (any amount) to show activity',
          type: 'defi',
          points: 400,
          timeEstimate: '5 min',
          link: 'https://app.baselayer.fi/borrow',
          completed: false
        },
        {
          id: 't2-5',
          title: 'Join Community',
          description: 'Join Telegram and Discord communities',
          type: 'social',
          points: 100,
          timeEstimate: '5 min',
          link: 'https://t.me/baselayer',
          completed: false
        },
        {
          id: 't2-6',
          title: 'Weekly Activity',
          description: 'Maintain active lending for 4+ weeks',
          type: 'holding',
          points: 600,
          timeEstimate: '4 weeks',
          link: null,
          completed: false
        }
      ]
    }
  ]

  const toggleTask = (taskId) => {
    setCompletedTasks(prev => {
      const newSet = new Set(prev)
      if (newSet.has(taskId)) {
        newSet.delete(taskId)
      } else {
        newSet.add(taskId)
      }
      return newSet
    })
  }

  const getTaskTypeColor = (type) => {
    const colors = {
      basic: 'bg-blue-500/20 text-blue-400',
      verification: 'bg-purple-500/20 text-purple-400',
      interaction: 'bg-accent/20 text-accent',
      social: 'bg-pink-500/20 text-pink-400',
      defi: 'bg-primary/20 text-primary',
      referral: 'bg-orange-500/20 text-orange-400',
      holding: 'bg-yellow-500/20 text-yellow-400',
      bridge: 'bg-teal-500/20 text-teal-400'
    }
    return colors[type] || 'bg-text-secondary/20 text-text-secondary'
  }

  const calculateProgress = (tasks) => {
    const completed = tasks.filter(task => completedTasks.has(task.id)).length
    return Math.round((completed / tasks.length) * 100)
  }

  const calculatePoints = (tasks) => {
    return tasks
      .filter(task => completedTasks.has(task.id))
      .reduce((total, task) => total + task.points, 0)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-4">Task Checklists</h1>
        <p className="text-text-secondary">
          Complete tasks to qualify for airdrops. Track your progress and maximize your rewards.
        </p>
      </div>

      {/* Airdrop Task Lists */}
      <div className="space-y-8">
        {airdrops.map((airdrop) => {
          const progress = calculateProgress(airdrop.tasks)
          const earnedPoints = calculatePoints(airdrop.tasks)
          const totalPoints = airdrop.tasks.reduce((sum, task) => sum + task.points, 0)
          const completedCount = airdrop.tasks.filter(task => completedTasks.has(task.id)).length

          return (
            <div key={airdrop.id} className="bg-surface rounded-lg p-6 shadow-card">
              {/* Airdrop Header */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6 space-y-4 lg:space-y-0">
                <div>
                  <h2 className="text-xl font-semibold text-text-primary mb-2">{airdrop.name}</h2>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
                    <div className="flex items-center space-x-1">
                      <DollarSign className="w-4 h-4" />
                      <span>{airdrop.expectedValue}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{airdrop.timeRemaining}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <CheckSquare className="w-4 h-4" />
                      <span>{completedCount}/{airdrop.totalTasks} tasks</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-text-secondary">Points Earned</p>
                  <p className="text-2xl font-bold text-accent">{earnedPoints.toLocaleString()}</p>
                  <p className="text-xs text-text-secondary">of {totalPoints.toLocaleString()}</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-text-secondary">Overall Progress</span>
                  <span className="text-sm font-semibold text-text-primary">{progress}%</span>
                </div>
                <div className="w-full bg-bg rounded-full h-3">
                  <div
                    className="h-3 rounded-full bg-gradient-to-r from-accent to-primary transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Task List */}
              <div className="space-y-4">
                {airdrop.tasks.map((task) => {
                  const isCompleted = completedTasks.has(task.id)
                  
                  return (
                    <div
                      key={task.id}
                      className={`border rounded-lg p-4 transition-all duration-200 ${
                        isCompleted 
                          ? 'border-accent/30 bg-accent/5' 
                          : 'border-bg hover:border-surface'
                      }`}
                    >
                      <div className="flex items-start space-x-4">
                        {/* Checkbox */}
                        <button
                          onClick={() => toggleTask(task.id)}
                          className="flex-shrink-0 mt-1"
                        >
                          {isCompleted ? (
                            <CheckSquare className="w-5 h-5 text-accent" />
                          ) : (
                            <Square className="w-5 h-5 text-text-secondary hover:text-text-primary" />
                          )}
                        </button>

                        {/* Task Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                            <h3 className={`font-medium ${
                              isCompleted ? 'text-accent line-through' : 'text-text-primary'
                            }`}>
                              {task.title}
                            </h3>
                            <div className="flex items-center space-x-2 mt-1 sm:mt-0">
                              <span className={`px-2 py-1 rounded text-xs font-medium ${getTaskTypeColor(task.type)}`}>
                                {task.type}
                              </span>
                              <span className="text-sm font-semibold text-accent">
                                +{task.points} pts
                              </span>
                            </div>
                          </div>
                          
                          <p className="text-sm text-text-secondary mb-2">{task.description}</p>
                          
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                            <div className="flex items-center space-x-4 text-xs text-text-secondary">
                              <div className="flex items-center space-x-1">
                                <Clock className="w-3 h-3" />
                                <span>{task.timeEstimate}</span>
                              </div>
                            </div>
                            
                            {task.link && (
                              <a
                                href={task.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center space-x-1 text-primary hover:text-accent transition-colors duration-200 text-sm mt-2 sm:mt-0"
                              >
                                <span>Complete Task</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default TaskChecklists