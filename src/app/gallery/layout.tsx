import React from 'react'

export default function GalleryLayout({children}: {children: React.ReactNode}) {
  return (
    <main className="relative bg-[url('/leaves-background-gallery.webp')] bg-cover bg-center bg-no-repeat">
      <div className="absolute inset-0 rounded-b-lg bg-white/10" />
      {children}
    </main>
  )
}
