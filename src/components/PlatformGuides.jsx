import React, { useState } from 'react'
import InteractiveGuide from './InteractiveGuide'
import { ExternalLink, BookOpen, Zap, Shield, Coins } from 'lucide-react'

const PlatformGuides = () => {
  const [selectedPlatform, setSelectedPlatform] = useState('base')

  const platforms = [
    {
      id: 'base',
      name: 'Base Network',
      icon: '🔵',
      description: 'Layer 2 solution built by Coinbase with low fees and fast transactions',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'optimism',
      name: 'Optimism',
      icon: '🔴',
      description: 'Optimistic rollup with retroactive public goods funding',
      color: 'from-red-500 to-pink-500'
    },
    {
      id: 'arbitrum',
      name: 'Arbitrum',
      icon: '🔷',
      description: 'Leading L2 with extensive DeFi ecosystem and governance token',
      color: 'from-blue-600 to-indigo-600'
    },
    {
      id: 'polygon',
      name: 'Polygon',
      icon: '🟣',
      description: 'Ethereum scaling platform with diverse ecosystem',
      color: 'from-purple-500 to-violet-500'
    }
  ]

  const guides = {
    base: {
      title: 'Getting Started with Base Network',
      sections: [
        {
          title: 'Setting Up Your Wallet',
          icon: Shield,
          steps: [
            'Install MetaMask or use Coinbase Wallet',
            'Add Base network to your wallet',
            'Network details: Chain ID 8453, RPC: https://mainnet.base.org',
            'Get some ETH on Base for gas fees'
          ],
          tips: 'Use the official Base bridge for the lowest fees when moving from Ethereum.'
        },
        {
          title: 'Bridging Assets',
          icon: Zap,
          steps: [
            'Visit bridge.base.org',
            'Connect your wallet',
            'Select amount of ETH to bridge',
            'Confirm transaction and wait for finalization (~7 minutes)',
            'Assets will appear in your Base wallet'
          ],
          tips: 'Bridge during low gas periods (weekends/nights) to save on Ethereum fees.'
        },
        {
          title: 'DeFi Interactions',
          icon: Coins,
          steps: [
            'Visit Uniswap on Base (app.uniswap.org)',
            'Swap tokens to create transaction history',
            'Try Base-native protocols like Aerodrome',
            'Provide liquidity to earn fees and boost airdrop eligibility',
            'Use protocols multiple times over different days'
          ],
          tips: 'Interact with multiple protocols and maintain activity for better airdrop scores.'
        }
      ]
    },
    optimism: {
      title: 'Maximizing Optimism Opportunities',
      sections: [
        {
          title: 'Network Setup',
          icon: Shield,
          steps: [
            'Add Optimism network to MetaMask',
            'Chain ID: 10, RPC: https://mainnet.optimism.io',
            'Bridge ETH using the official bridge',
            'Get familiar with OP token governance'
          ],
          tips: 'Optimism rewards public goods funding - participate in governance for bonus points.'
        },
        {
          title: 'Protocol Interactions',
          icon: Zap,
          steps: [
            'Use Uniswap V3 on Optimism',
            'Try Synthetix for synthetic assets',
            'Lend/borrow on AAVE',
            'Vote on OP governance proposals',
            'Delegate your OP tokens'
          ],
          tips: 'Consistent weekly activity is more valuable than one-time large transactions.'
        }
      ]
    },
    arbitrum: {
      title: 'Arbitrum Ecosystem Guide',
      sections: [
        {
          title: 'Getting Started',
          icon: Shield,
          steps: [
            'Add Arbitrum One network (Chain ID: 42161)',
            'Bridge using Arbitrum Bridge',
            'Explore the extensive DeFi ecosystem',
            'Consider Arbitrum Nova for NFTs and gaming'
          ],
          tips: 'Arbitrum has the largest L2 ecosystem - explore diverse protocols.'
        },
        {
          title: 'Advanced Strategies',
          icon: Coins,
          steps: [
            'Use GMX for perpetual trading',
            'Try Radiant Capital for lending',
            'Explore Camelot for DEX trading',
            'Participate in ARB governance',
            'Use multiple protocols weekly'
          ],
          tips: 'Arbitrum values long-term users - maintain consistent activity.'
        }
      ]
    },
    polygon: {
      title: 'Polygon Ecosystem Navigation',
      sections: [
        {
          title: 'Network Configuration',
          icon: Shield,
          steps: [
            'Add Polygon network (Chain ID: 137)',
            'Bridge assets via Polygon Bridge',
            'Get MATIC for gas fees',
            'Explore Polygon PoS and zkEVM'
          ],
          tips: 'Polygon has extremely low fees - perfect for experimenting with new protocols.'
        },
        {
          title: 'DeFi and Gaming',
          icon: Zap,
          steps: [
            'Use QuickSwap for DEX trading',
            'Try AAVE Polygon for lending',
            'Explore gaming dApps like Decentraland',
            'Stake MATIC for network rewards',
            'Use polygon-native protocols'
          ],
          tips: 'Polygon rewards ecosystem participation - try gaming and NFT platforms.'
        }
      ]
    }
  }

  const currentGuide = guides[selectedPlatform]
  const currentPlatform = platforms.find(p => p.id === selectedPlatform)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-4">Platform Guides</h1>
        <p className="text-text-secondary">
          Step-by-step guides for interacting with different blockchain networks to maximize your airdrop eligibility.
        </p>
      </div>

      {/* Platform Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {platforms.map((platform) => (
          <button
            key={platform.id}
            onClick={() => setSelectedPlatform(platform.id)}
            className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
              selectedPlatform === platform.id
                ? 'border-accent bg-accent/10'
                : 'border-surface bg-surface hover:border-accent/50'
            }`}
          >
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-2xl">{platform.icon}</span>
              <h3 className="font-semibold text-text-primary">{platform.name}</h3>
            </div>
            <p className="text-sm text-text-secondary line-clamp-2">{platform.description}</p>
          </button>
        ))}
      </div>

      {/* Guide Content */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        {/* Guide Header */}
        <div className="mb-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${currentPlatform.color} flex items-center justify-center text-2xl`}>
              {currentPlatform.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text-primary">{currentGuide.title}</h2>
              <p className="text-text-secondary">{currentPlatform.description}</p>
            </div>
          </div>
        </div>

        {/* Guide Sections */}
        <div className="space-y-8">
          {currentGuide.sections.map((section, index) => (
            <InteractiveGuide
              key={index}
              title={section.title}
              icon={section.icon}
              steps={section.steps}
              tips={section.tips}
              variant="default"
            />
          ))}
        </div>

        {/* Additional Resources */}
        <div className="mt-8 p-4 bg-bg/50 rounded-lg">
          <h3 className="text-lg font-semibold text-text-primary mb-3 flex items-center space-x-2">
            <BookOpen className="w-5 h-5" />
            <span>Additional Resources</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href={`https://${selectedPlatform}.org`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 bg-surface rounded-md hover:bg-surface/80 transition-colors duration-200"
            >
              <span className="text-text-primary">Official Documentation</span>
              <ExternalLink className="w-4 h-4 text-text-secondary" />
            </a>
            <a
              href={`https://bridge.${selectedPlatform}.org`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 bg-surface rounded-md hover:bg-surface/80 transition-colors duration-200"
            >
              <span className="text-text-primary">Official Bridge</span>
              <ExternalLink className="w-4 h-4 text-text-secondary" />
            </a>
            <a
              href={`https://defillama.com/chain/${currentPlatform.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 bg-surface rounded-md hover:bg-surface/80 transition-colors duration-200"
            >
              <span className="text-text-primary">DeFi Ecosystem</span>
              <ExternalLink className="w-4 h-4 text-text-secondary" />
            </a>
            <a
              href={`https://l2beat.com/scaling/projects/${selectedPlatform}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 bg-surface rounded-md hover:bg-surface/80 transition-colors duration-200"
            >
              <span className="text-text-primary">Network Stats</span>
              <ExternalLink className="w-4 h-4 text-text-secondary" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlatformGuides