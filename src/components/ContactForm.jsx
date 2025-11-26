import React, { useState } from 'react'

export default function ContactForm() {
  const [form, setForm] = useState({ full_name: '', email: '', phone_number: '' })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setMessage(null)
    // Mock submission
    setTimeout(() => {
      setMessage('Thanks — we saved your spot.')
      setForm({ full_name: '', email: '', phone_number: '' })
      setLoading(false)
    }, 1000)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto glass p-6 rounded-lg">
      <h3 className="font-heading text-xl mb-3">Join the Community</h3>
      <div className="grid grid-cols-1 gap-3">
        <label className="flex flex-col text-sm">
          <span className="mb-1">Full name</span>
          <input value={form.full_name} onChange={e => setForm({ ...form, full_name: e.target.value })} required className="p-3 rounded bg-transparent border" />
        </label>
        <label className="flex flex-col text-sm">
          <span className="mb-1">Email</span>
          <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} type="email" required className="p-3 rounded bg-transparent border" />
        </label>
        <label className="flex flex-col text-sm">
          <span className="mb-1">Phone</span>
          <input value={form.phone_number} onChange={e => setForm({ ...form, phone_number: e.target.value })} className="p-3 rounded bg-transparent border" />
        </label>
        <div>
          <button type="submit" disabled={loading} className="btn-gold px-4 py-2 rounded">{loading ? 'Saving...' : 'Join'}</button>
        </div>
        {message && <p className="text-sm mt-2">{message}</p>}
      </div>
    </form>
  )
}
