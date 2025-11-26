import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

import heroPoster from '../assets/images/hero-poster.png'

export default function HomeScreen() {
  return (
    <div>
      <section className="relative min-h-[60vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-b from-royal-800/40 to-black/60" />
        <div className="max-w-6xl mx-auto px-6 z-10 py-24">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-6xl font-heading leading-tight">Master Your Financial Future.</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-4 text-xl max-w-2xl">From debt freedom to business grants. The ultimate financial masterclass.</motion.p>
          <div className="mt-8">
            <Link to="/courses" className="btn-gold px-6 py-3 rounded font-semibold">Start Learning</Link>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 w-1/2 h-full hidden lg:block overflow-hidden">
          <div className="h-full w-full bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${heroPoster})` }} />
        </div>
      </section>

      

      <section className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-heading mb-6">Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {['First Time Home Buyer', 'Living Debt Free', 'Student Loan Payoff', 'Credit Repair'].map((t) => (
              <div key={t} className="p-6 glass rounded-lg hover:scale-[1.01] transition-shadow cursor-pointer">
                <h3 className="font-medium">{t}</h3>
                <p className="text-sm mt-2 text-gray-200">Short description goes here.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
