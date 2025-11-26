import React, { useState } from 'react'
import { gallery } from '../assets/data/galleryData'
import { videos } from '../assets/data/videoData'
import { motion } from 'framer-motion'

export default function MediaGallery(){
  const [lightbox, setLightbox] = useState(null)

  return (
    <section className="max-w-6xl mx-auto py-12">
      <h2 className="font-heading text-3xl mb-6">Gallery</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {gallery.map(item => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.02 }}
            className="rounded overflow-hidden p-0 border-0 bg-transparent"
            onClick={() => setLightbox({ type: 'image', src: item.src, alt: item.alt })}
            aria-label={`Open ${item.alt}`}
          >
            <img src={item.src} alt={item.alt} className="w-full h-40 object-cover cursor-pointer"/>
          </motion.button>
        ))}
      </div>

      <h3 className="mt-8 font-heading text-2xl">Videos</h3>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        {videos.map(v => (
          <div key={v.id} className="rounded overflow-hidden glass p-2">
            <button className="w-full p-0 border-0 bg-transparent" onClick={() => setLightbox({ type: 'video', src: v.src, thumb: v.thumb, title: v.title })}>
              <img src={v.thumb} alt={v.title} className="w-full h-48 object-cover cursor-pointer"/>
            </button>
            <div className="mt-2">{v.title}</div>
          </div>
        ))}
      </div>

      {lightbox && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6" onClick={() => setLightbox(null)}>
          <div className="max-w-4xl w-full">
            {lightbox.type === 'image' ? (
              <img src={lightbox.src} alt={lightbox.alt} className="w-full h-auto rounded-lg" />
            ) : (
              <video controls autoPlay className="w-full h-auto rounded-lg bg-black">
                <source src={lightbox.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
