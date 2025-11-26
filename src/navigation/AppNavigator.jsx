import React from 'react'
import { Routes, Route } from 'react-router-dom'
import HomeScreen from '../screens/HomeScreen'
import About from '../components/About'
import ServicesScreen from '../screens/ServicesScreen'
import CommunityScreen from '../screens/CommunityScreen'
import CalculatorScreen from '../screens/CalculatorScreen'
import CoursesScreen from '../screens/CoursesScreen'
import GalleryScreen from '../screens/GalleryScreen'
import ContactScreen from '../screens/ContactScreen'
import PrivacyPolicyScreen from '../screens/PrivacyPolicyScreen'
import TermsOfServiceScreen from '../screens/TermsOfServiceScreen'
import NotFoundScreen from '../screens/NotFoundScreen'

export default function AppNavigator(){
  return (
    <main>
      <Routes>
        <Route path="/" element={<HomeScreen/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/services" element={<ServicesScreen/>} />
        <Route path="/community" element={<CommunityScreen/>} />
        <Route path="/calculator" element={<CalculatorScreen/>} />
        <Route path="/courses" element={<CoursesScreen/>} />
        <Route path="/gallery" element={<GalleryScreen/>} />
        <Route path="/contact" element={<ContactScreen/>} />
        <Route path="/privacy" element={<PrivacyPolicyScreen/>} />
        <Route path="/terms" element={<TermsOfServiceScreen/>} />
        <Route path="*" element={<NotFoundScreen/>} />
      </Routes>
    </main>
  )
}
