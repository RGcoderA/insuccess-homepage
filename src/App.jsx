import React from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import AppNavigator from './navigation/AppNavigator'
import Navbar from './components/Navbar'
import SalePopup from './components/SalePopup'
import MediaGallery from './components/MediaGallery'
import ExternalLink from './components/ExternalLink'
import Footer from './components/Footer'


export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-royal-800 text-white">
        <Navbar />
        <SalePopup />
        <AppNavigator />
        <MediaGallery />
        <ExternalLink />
        <Footer />
      </div>
      
    </Router>
  )
}
