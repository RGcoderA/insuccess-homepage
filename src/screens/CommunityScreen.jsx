import React from 'react'
import ContactForm from '../components/ContactForm'

export default function CommunityScreen(){
  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <h1 className="font-heading text-3xl mb-6">Community</h1>
      <p className="text-gray-200 mb-6">Join a supportive community committed to your financial success.</p>
      <ContactForm />
    </div>
  )
}
