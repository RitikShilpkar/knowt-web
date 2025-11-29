'use client'

import { motion } from 'framer-motion'
import { Download, ArrowRight } from 'lucide-react'

export default function DownloadCTA() {
  return (
    <section id="download" className="relative py-24 md:py-32 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
      
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-primary-purple/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-primary-teal/20 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Ready to Study Smarter?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Download Knowt today and transform your study materials into an AI-powered learning companion
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            {/* App Store Button */}
            <motion.a
              href="#"
              className="group flex items-center space-x-3 px-8 py-4 bg-white text-neutral-dark rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-10 h-10 bg-neutral-dark rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">🍎</span>
              </div>
              <div className="text-left">
                <div className="text-xs text-neutral-dark/60">Download on the</div>
                <div className="text-lg font-bold">App Store</div>
              </div>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>

            {/* Google Play Button */}
            <motion.a
              href="#"
              className="group flex items-center space-x-3 px-8 py-4 bg-white text-neutral-dark rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-10 h-10 bg-neutral-dark rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">▶</span>
              </div>
              <div className="text-left">
                <div className="text-xs text-neutral-dark/60">Get it on</div>
                <div className="text-lg font-bold">Google Play</div>
              </div>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex items-center justify-center space-x-8 text-white/80 text-sm"
          >
            <div className="flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Free to download</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>⭐</span>
              <span>4.9/5 rating</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>👥</span>
              <span>100K+ students</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

