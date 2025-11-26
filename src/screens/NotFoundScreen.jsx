import React from 'react'
import { Link } from 'react-router-dom'
export default function NotFoundScreen(){
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <h1 className="text-4xl font-heading">404</h1>
      <p className="mt-2 text-gray-300">Page not found</p>
      <Link to="/" className="mt-4 underline">Return home</Link>
    </div>
  )
}
