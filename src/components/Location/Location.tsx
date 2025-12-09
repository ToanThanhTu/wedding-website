'use client'

import Image from 'next/image'
import {motion} from 'motion/react'
import event from '../../data/event'

/**
 * Location section displaying wedding date/time and venue information.
 * Features date header with ceremony and reception details, divided by thin lines.
 *
 * @component
 * @example
 * ```tsx
 * <Location />
 * ```
 */
export default function Location() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center">
      <Image
        src="/location/location-background.webp"
        alt="Wedding location background"
        fill
        className="object-cover object-bottom"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 flex w-full max-w-md flex-col gap-6 px-8 text-white">
        {/* Date Header */}
        <motion.h2
          className="text-4xl"
          initial={{opacity: 0, y: -30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.8, ease: 'easeOut'}}
        >
          {event.date}
        </motion.h2>

        {/* Divider */}
        <motion.div
          className="w-full border-t border-white/40"
          initial={{opacity: 0, scaleX: 0}}
          whileInView={{opacity: 1, scaleX: 1}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.6, ease: 'easeOut', delay: 0.2}}
        />

        {/* Ceremony Article */}
        <motion.article
          className="flex flex-col gap-2"
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.8, ease: 'easeOut', delay: 0.3}}
        >
          <h3 className="text-lg font-semibold">{event.ceremony.name}</h3>
          <p className="text-white/80">{event.ceremony.time}</p>
          <p className="text-white/80">{event.ceremony.locationName}</p>
          <p className="text-sm text-white/60">{event.ceremony.address}</p>
          <a
            href={event.ceremony.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex w-fit items-center gap-1 rounded border border-white/40 px-3 py-1 text-xs font-medium tracking-wider text-white/80 uppercase transition-colors hover:border-white hover:text-white"
          >
            Maps
          </a>
        </motion.article>

        {/* Divider */}
        <motion.div
          className="w-full border-t border-white/40"
          initial={{opacity: 0, scaleX: 0}}
          whileInView={{opacity: 1, scaleX: 1}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.6, ease: 'easeOut', delay: 0.5}}
        />

        {/* Reception Article */}
        <motion.article
          className="flex flex-col gap-2"
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.8, ease: 'easeOut', delay: 0.6}}
        >
          <h3 className="text-lg font-semibold">{event.reception.name}</h3>
          <p className="text-white/80">{event.reception.time}</p>
          <p className="text-white/80">{event.reception.locationName}</p>
          <p className="text-sm text-white/60">{event.reception.address}</p>
          <a
            href={event.reception.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex w-fit items-center gap-1 rounded border border-white/40 px-3 py-1 text-xs font-medium tracking-wider text-white/80 uppercase transition-colors hover:border-white hover:text-white"
          >
            Maps
          </a>
        </motion.article>
      </div>
    </section>
  )
}
