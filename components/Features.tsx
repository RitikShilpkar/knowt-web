'use client'

import { motion } from 'framer-motion'
import {
  MessageSquare,
  Sparkles,
  FileText,
  Calendar,
  HelpCircle,
  TrendingUp,
  BookOpen,
  Award,
} from 'lucide-react'
import FeatureCard from './FeatureCard'

const features = [
  {
    icon: MessageSquare,
    title: 'Chat with PDFs',
    description: 'Ask questions about your documents and get instant, accurate answers with source references.',
    gradient: 'from-primary-blue to-primary-purple',
  },
  {
    icon: Sparkles,
    title: 'AI Guide with Personality',
    description: 'Customize your AI teacher with personality sliders—make them formal, friendly, or fun!',
    gradient: 'from-primary-purple to-primary-teal',
  },
  {
    icon: FileText,
    title: 'Smart Flashcards',
    description: 'Auto-generate flashcards from your notes. Study smarter with spaced repetition algorithms.',
    gradient: 'from-primary-teal to-primary-blue',
  },
  {
    icon: Calendar,
    title: 'Exam Prep Plans',
    description: 'Get personalized study schedules and exam prep plans tailored to your learning pace.',
    gradient: 'from-primary-blue to-primary-purple',
  },
  {
    icon: HelpCircle,
    title: 'Auto-Generated Quizzes',
    description: 'Test your knowledge with quizzes created from your study materials. Instant feedback included.',
    gradient: 'from-primary-purple to-primary-teal',
  },
  {
    icon: TrendingUp,
    title: 'Progress Tracking',
    description: 'Visualize your learning journey with detailed analytics, streaks, and performance insights.',
    gradient: 'from-primary-teal to-primary-blue',
  },
  {
    icon: BookOpen,
    title: 'File Library',
    description: 'Organize all your study materials in one place. Easy access to everything you need.',
    gradient: 'from-primary-blue to-primary-purple',
  },
  {
    icon: Award,
    title: 'Study Streaks & Gamification',
    description: 'Stay motivated with daily streaks, achievements, and rewards for consistent studying.',
    gradient: 'from-primary-purple to-primary-teal',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 md:py-32 bg-neutral-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-neutral-dark mb-4">
            Everything You Need to Study Smarter
          </h2>
          <p className="text-xl text-neutral-dark/70 max-w-2xl mx-auto">
            Powerful features designed to make learning faster, easier, and more engaging
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              gradient={feature.gradient}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

