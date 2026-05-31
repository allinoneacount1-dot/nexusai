import { motion } from 'framer-motion'
import { Shield, TrendingUp, Brain, Zap, Lock, BarChart3 } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Smart Contract Auditing',
    desc: 'AI scans Solidity, Rust, and Move contracts for vulnerabilities in seconds. Detects reentrancy, overflow, and logic flaws before deployment.',
    color: 'from-red-500 to-orange-500',
  },
  {
    icon: TrendingUp,
    title: 'Trading Signals',
    desc: 'ML models analyze on-chain data, whale movements, and social sentiment to generate high-confidence buy/sell signals in real-time.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Brain,
    title: 'Portfolio Optimization',
    desc: 'AI-driven rebalancing suggestions based on your risk profile, market conditions, and correlation analysis across 500+ assets.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Zap,
    title: 'MEV Protection',
    desc: 'Detect and avoid sandwich attacks, frontrunning, and other MEV strategies. Protect your transactions before they hit the mempool.',
    color: 'from-yellow-500 to-amber-500',
  },
  {
    icon: Lock,
    title: 'Rug Pull Detection',
    desc: 'Real-time monitoring of token contracts for suspicious patterns — hidden mints, ownership renegades, and liquidity drains.',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: BarChart3,
    title: 'On-Chain Analytics',
    desc: 'Deep wallet profiling, token flow analysis, and DEX aggregation. Understand who is buying, selling, and accumulating.',
    color: 'from-indigo-500 to-violet-500',
  },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Features() {
  return (
    <section id="features" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-accent uppercase tracking-wider">Features</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Everything you need to <span className="gradient-text">dominate</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            From smart contract security to portfolio management — one platform, zero compromises.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="group p-8 rounded-2xl bg-surface-card border border-white/5 card-hover"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5`}>
                <f.icon size={22} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{f.title}</h3>
              <p className="text-gray-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
