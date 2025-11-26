import React from 'react'
import { Link } from 'react-router-dom'

import logo from '../assets/images/logo.png'

export default function Navbar() {
  return (
    <header className="w-full py-4 px-6 border-b border-royal-700 glass">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Insuccess logo" className="h-10 w-10 object-contain" />
          <span className="font-heading text-xl">Insuccess</span>
        </Link>
        <nav className="space-x-6 hidden md:block">
          <Link to="/about" className="text-sm">About</Link>
          <Link to="/services" className="text-sm">Services</Link>
          <Link to="/courses" className="text-sm">Courses</Link>
          <Link to="/calculator" className="text-sm">Debt Calculator</Link>
          <Link to="/community" className="text-sm">Community</Link>
        </nav>
      </div>
    </header>
  )
}
