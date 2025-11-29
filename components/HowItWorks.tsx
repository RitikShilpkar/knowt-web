'use client'

import { motion } from 'framer-motion'
import { Upload, Sparkles, MessageSquare } from 'lucide-react'

const steps = [
  {
    icon: Upload,
    title: 'Upload Your PDFs & Notes',
    description: 'Drag and drop your study materials—PDFs, documents, images, or notes. Knowt processes everything instantly.',
    color: 'from-primary-blue to-primary-purple',
  },
  {
    icon: Sparkles,
    title: 'Create Your AI Guide',
    description: 'Customize your AI teacher with personality sliders. Choose how they explain concepts—formal, friendly, or fun!',
    color: 'from-primary-purple to-primary-teal',
  },
  {
    icon: MessageSquare,
    title: 'Chat, Study & Revise',
    description: 'Ask questions, get instant answers with references, generate flashcards, and track your progress—all in one place.',
    color: 'from-primary-teal to-primary-blue',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-neutral-dark mb-4">
            How Knowt Works
          </h2>
          <p className="text-xl text-neutral-dark/70 max-w-2xl mx-auto">
            Three simple steps to transform your study materials into an AI-powered learning companion
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="relative"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center text-white font-heading font-bold text-xl shadow-lg">
                  {index + 1}
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow h-full">
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mb-6`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-heading font-bold text-neutral-dark mb-4">
                    {step.title}
                  </h3>
                  <p className="text-neutral-dark/70 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Connecting Line (Desktop) */}
        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-2/3 h-0.5 bg-gradient-to-r from-primary-blue via-primary-purple to-primary-teal mt-8" />
      </div>
    </section>
  )
}

