import React from 'react'

const courses = [
  { id: 'c1', title: 'The Art of Credit', duration: '2h 10m' },
  { id: 'c2', title: 'Grant Mastery', duration: '1h 40m' },
  { id: 'c3', title: 'Business 101', duration: '3h 05m' }
]

export default function CoursesScreen(){
  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <h1 className="font-heading text-3xl mb-6">Courses</h1>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {courses.map(c=> (
          <article key={c.id} className="min-w-[260px] glass p-4 rounded">
            <div className="h-40 bg-gray-800 rounded mb-3" />
            <h3 className="font-semibold">{c.title}</h3>
            <p className="text-sm text-gray-200 mt-1">{c.duration}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
