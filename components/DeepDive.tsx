'use client'

import { motion } from 'framer-motion'
import { MessageSquare, Sparkles, Calendar, FileText } from 'lucide-react'

const deepDives = [
  {
    icon: MessageSquare,
    title: 'Chat With Your Notes (RAG)',
    subtitle: 'Get answers with references',
    description: 'Ask any question about your uploaded materials and receive instant, accurate answers. Every response includes source references, so you know exactly where the information came from.',
    features: [
      'Real-time document understanding',
      'Source citations for every answer',
      'Context-aware responses',
      'Multi-document queries',
    ],
    gradient: 'from-primary-blue to-primary-purple',
    imageSide: 'left' as const,
  },
  {
    icon: Sparkles,
    title: 'Create Your Own AI Teacher',
    subtitle: 'Personality sliders & customization',
    description: 'Customize your AI guide to match your learning style. Adjust personality traits, teaching methods, and even the tone of explanations. Make learning feel personal.',
    features: [
      'Personality sliders (formal → fun)',
      'Custom avatar selection',
      'Role-based teaching styles',
      'Adaptive learning preferences',
    ],
    gradient: 'from-primary-purple to-primary-teal',
    imageSide: 'right' as const,
  },
  {
    icon: Calendar,
    title: 'Exam Prep Mode',
    subtitle: 'Smart scheduling & performance tracking',
    description: 'Plan your study sessions with AI-powered scheduling. Track your progress with visual heatmaps, performance analytics, and personalized recommendations.',
    features: [
      'AI-generated study schedules',
      'Performance heatmaps',
      'Task prioritization',
      'Progress analytics dashboard',
    ],
    gradient: 'from-primary-teal to-primary-blue',
    imageSide: 'left' as const,
  },
  {
    icon: FileText,
    title: 'Flashcards & Quizzes',
    subtitle: 'Auto-generated from your notes',
    description: 'Transform your study materials into interactive flashcards and quizzes. Use spaced repetition to remember better and test your knowledge instantly.',
    features: [
      'Auto-generated flashcards',
      'Interactive quiz creation',
      'Spaced repetition algorithm',
      'Instant feedback & scoring',
    ],
    gradient: 'from-primary-blue to-primary-purple',
    imageSide: 'right' as const,
  },
]

export default function DeepDive() {
  return (
    <section className="py-24 md:py-32 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {deepDives.map((dive, index) => {
          const Icon = dive.icon
          const isLeft = dive.imageSide === 'left'
          
          return (
            <div key={dive.title} className="mb-24 last:mb-0">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
              >
                {/* Content */}
                <div className="flex-1">
                  <div className={`inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-br ${dive.gradient} rounded-full mb-4`}>
                    <Icon className="w-5 h-5 text-white" />
                    <span className="text-white font-medium">{dive.subtitle}</span>
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-heading font-bold text-neutral-dark mb-4">
                    {dive.title}
                  </h3>
                  
                  <p className="text-lg text-neutral-dark/70 mb-6 leading-relaxed">
                    {dive.description}
                  </p>
                  
                  <ul className="space-y-3">
                    {dive.features.map((feature) => (
                      <li key={feature} className="flex items-start space-x-3">
                        <div className={`w-6 h-6 bg-gradient-to-br ${dive.gradient} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-neutral-dark/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Image/Mockup */}
                <div className="flex-1">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className={`relative bg-gradient-to-br ${dive.gradient} rounded-3xl p-8 shadow-2xl`}
                  >
                    <div className="bg-white rounded-2xl p-6 h-96 flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <div className={`w-20 h-20 bg-gradient-to-br ${dive.gradient} rounded-2xl flex items-center justify-center mx-auto`}>
                          <Icon className="w-10 h-10 text-white" />
                        </div>
                        <div className="space-y-2">
                          <div className="h-4 bg-neutral-light rounded w-48 mx-auto" />
                          <div className="h-4 bg-neutral-light rounded w-32 mx-auto" />
                        </div>
                        <p className="text-sm text-neutral-dark/60">
                          {dive.title} Mockup
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

