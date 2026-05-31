import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Shield, TrendingUp } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient grid-pattern overflow-hidden">
      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-32 pb-20 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
        >
          <Sparkles size={14} className="text-primary-light" />
          <span className="text-sm text-primary-light font-medium">Powered by Advanced AI Models</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold leading-tight mb-6"
        >
          <span className="text-white">Crypto Intelligence</span>
          <br />
          <span className="gradient-text">Powered by AI</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Real-time smart contract auditing, AI trading signals, and portfolio optimization. 
          Make smarter decisions with machine learning that never sleeps.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a href="#cta" className="group px-8 py-4 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold flex items-center gap-2 hover:opacity-90 transition-all glow">
            Start Free Trial
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#features" className="px-8 py-4 rounded-full border border-white/10 text-white font-semibold hover:bg-white/5 transition-all">
            Explore Features
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
        >
          {[
            { icon: Shield, value: '10K+', label: 'Contracts Audited' },
            { icon: TrendingUp, value: '94%', label: 'Signal Accuracy' },
            { icon: Sparkles, value: '$2.4B', label: 'Assets Optimized' },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center p-6 rounded-2xl bg-surface-card/50 border border-white/5">
              <stat.icon size={24} className="text-accent mb-3" />
              <span className="text-3xl font-bold text-white mb-1">{stat.value}</span>
              <span className="text-sm text-gray-400">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
