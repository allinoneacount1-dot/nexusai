import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function CTA() {
  return (
    <section id="cta" className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative p-12 md:p-16 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/10 text-center overflow-hidden"
        >
          {/* BG glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
              <Sparkles size={14} className="text-accent" />
              <span className="text-sm text-gray-300">14-day free trial • No credit card required</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Ready to trade <span className="gradient-text">smarter</span>?
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto mb-8 text-lg">
              Join 50,000+ traders and developers who trust NexusAI for crypto intelligence.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#" className="group px-8 py-4 rounded-full bg-white text-surface font-semibold flex items-center gap-2 hover:bg-gray-100 transition-all">
                Start Free Trial
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#" className="px-8 py-4 rounded-full border border-white/20 text-white font-semibold hover:bg-white/5 transition-all">
                View Documentation
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
