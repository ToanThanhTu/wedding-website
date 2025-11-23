import React from 'react'

export default function GalleryLayout({children}: {children: React.ReactNode}) {
  return (
    <main className="relative bg-[url('/gallery-background.webp')] bg-cover bg-center bg-repeat">
      <div className="absolute inset-0 rounded-b-lg bg-white/50" />

      <div className="relative z-10">{children}</div>
    </main>
  )
}
