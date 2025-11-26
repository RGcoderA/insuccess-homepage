import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function SalePopup() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    // try{
    //   const dismissed = localStorage.getItem('bf_dismissed')
    //   if (dismissed === '1') return
    // }catch(e){}
    const timer = setTimeout(() => setOpen(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  function dismiss() {
    try { localStorage.setItem('bf_dismissed', '1') } catch (e) { }
    setOpen(false)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={dismiss} />
          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} className="glass p-6 rounded-2xl max-w-lg mx-4 z-10">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-heading">Black Friday Sale</h3>
                <p className="mt-2 text-sm text-gray-200">50% Off Ultimate Credit Course — Limited time</p>
              </div>
              <button aria-label="dismiss" onClick={dismiss} className="text-xl font-bold">×</button>
            </div>
            <div className="mt-4 flex gap-3">
              <a href="/courses" className="btn-gold px-4 py-2 rounded shadow">Redeem Offer</a>
              <button onClick={dismiss} className="px-4 py-2 rounded border">No thanks</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
