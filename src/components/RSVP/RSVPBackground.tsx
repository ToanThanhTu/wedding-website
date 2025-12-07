'use client'

import React from 'react'
import Image from 'next/image'

interface RSVPBackgroundProps {
  children: React.ReactNode
}

/**
 * Shared background wrapper for RSVP and GalleryTeaser sections.
 * The background image scrolls naturally with both sections.
 */
export default function RSVPBackground({children}: RSVPBackgroundProps) {
  return (
    <div className="relative">
      {/* Fixed Background Image */}
      <div className="fixed inset-0 -z-10">
        <Image
          src="/rsvp/rsvp-background.webp"
          alt="Background"
          fill
          className="object-cover blur-xs"
        />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Content */}
      {children}
    </div>
  )
}
