'use client'

import Image from 'next/image'
import {motion} from 'motion/react'
import gallery from '../../data/gallery'
import {cn} from '@components/lib/utils'

interface GalleryPhoto {
  src: string
  alt: string
  width: number
  height: number
}

/**
 * Photo gallery component displaying wedding photos in a responsive grid.
 * Features scroll-triggered animations and optimized images.
 *
 * @component
 * @example
 * ```tsx
 * <Gallery />
 * ```
 */
export default function Gallery() {
  return (
    <section className={cn('px-6 pb-20', 'md:px-12 md:pb-40', 'lg:pb-60')}>
      <div className="mx-auto max-w-6xl">
        <div className={cn('columns-2 gap-4', 'md:columns-3 md:gap-6', 'xl:columns-4')}>
          {gallery.map((photo: GalleryPhoto, index: number) => (
            <motion.div
              key={photo.src}
              className={cn(
                'group relative mb-4 break-inside-avoid overflow-hidden rounded-lg',
                'md:mb-6',
              )}
              initial={{opacity: 0, y: 30}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{
                duration: 0.6,
                ease: 'easeOut',
                delay: index * 0.05, // Stagger animation
              }}
            >
              <motion.div whileHover={{scale: 1.05}} transition={{duration: 0.3, ease: 'easeOut'}}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  className="w-full rounded-lg"
                  loading="lazy"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
