'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Computer Science Student',
    image: '👩‍💻',
    quote: 'Knowt helped me complete my syllabus 2x faster. The AI explanations are so clear, and I love how it references my actual notes.',
    rating: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'Medical Student',
    image: '👨‍⚕️',
    quote: 'The exam prep feature is a game-changer. It created the perfect study schedule and I aced my finals!',
    rating: 5,
  },
  {
    name: 'Emma Rodriguez',
    role: 'Business Student',
    image: '👩‍💼',
    quote: 'Chatting with my PDFs feels like having a tutor available 24/7. The flashcards are incredibly helpful for memorization.',
    rating: 5,
  },
  {
    name: 'Alex Kim',
    role: 'Engineering Student',
    image: '👨‍🔧',
    quote: 'The personality sliders let me customize my AI teacher exactly how I want. Learning has never been this engaging!',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-neutral-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-neutral-dark mb-4">
            Loved by Students Everywhere
          </h2>
          <p className="text-xl text-neutral-dark/70 max-w-2xl mx-auto">
            Join thousands of students who are studying smarter with Knowt
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              whileHover={{ y: -8 }}
              className="bg-neutral-light rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all"
            >
              <Quote className="w-12 h-12 text-primary-blue mb-4 opacity-50" />
              
              <p className="text-lg text-neutral-dark mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center text-2xl">
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-dark">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-neutral-dark/60">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary-blue text-primary-blue" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

