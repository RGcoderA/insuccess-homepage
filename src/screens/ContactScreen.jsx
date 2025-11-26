import React from 'react'
import ContactForm from '../components/ContactForm'

export default function ContactScreen(){
  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <h1 className="font-heading text-3xl mb-6">Contact</h1>
      <ContactForm />
    </div>
  )
}
