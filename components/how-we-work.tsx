'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { PhoneCall, Search, Map, Repeat } from 'lucide-react'

const steps = [
  {
    icon: PhoneCall,
    step: '01',
    title: 'Intro Call',
    description:
      'A 15-minute call to hear where you are, what you need, and whether we\u2019re a fit. No pitch, no pressure.',
  },
  {
    icon: Search,
    step: '02',
    title: '2-Week Assessment',
    description:
      'I dig into your product, backlog, team, and stakeholders — then come back with a clear read on what\u2019s working and what\u2019s blocking you.',
  },
  {
    icon: Map,
    step: '03',
    title: 'Roadmap & Priorities',
    description:
      'A prioritized roadmap tied to business outcomes that engineering, sales, and leadership can all rally around.',
  },
  {
    icon: Repeat,
    step: '04',
    title: 'Delivery Cadence',
    description:
      'A steady rhythm of decisions, updates, and releases — adapting as priorities shift, until you don\u2019t need me anymore.',
  },
]

export default function HowWeWork() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="how-we-work" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            How We&apos;d Work Together
          </h2>
          <div className="w-24 h-1 bg-blue-700 mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A simple, predictable path from first call to shipped outcomes
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative bg-gradient-to-br from-blue-50 to-slate-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="absolute top-4 right-4 text-4xl font-bold text-blue-700 opacity-10">
                  {step.step}
                </div>
                <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-blue-700" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 max-w-3xl mx-auto text-center bg-white rounded-xl p-6 shadow-md border border-blue-100"
        >
          <h3 className="text-lg font-bold text-gray-900 mb-2">Typical engagement</h3>
          <p className="text-gray-600">
            2–5 days per week, 4–12 weeks to start — then we scale up or down with your needs.
            You get product leadership without a full-time hire.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
