import React from 'react'
export default function ServicesScreen(){
  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <h1 className="font-heading text-3xl mb-6">Our Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {['First Time Home Buyer','Living Debt Free','Student Loan Payoff','Credit Repair'].map(s=> (
          <article key={s} className="glass p-6 rounded">
            <h3 className="font-semibold">{s}</h3>
            <p className="mt-2 text-sm text-gray-200">Longer service explanation lives here. Why it helps and what to expect.</p>
          </article>
        ))}
      </div>
    </div>
  )
}
