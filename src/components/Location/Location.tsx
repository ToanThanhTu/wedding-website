'use client'

import alexBrush from '@fonts/alexBrush'
import Image from 'next/image'
import {motion} from 'motion/react'

/**
 * Location section displaying wedding date/time and venue information.
 * Features two stacked articles with background images and scroll animations.
 *
 * @component
 * @example
 * ```tsx
 * <Location />
 * ```
 */
export default function Location() {
  return (
    <section id="location" className="flex min-h-screen flex-col">
      {/* When Article */}
      <article className="relative flex h-[50vh] flex-col items-center justify-center">
        <Image
          src="/when.webp"
          alt="When - Wedding date and time"
          fill
          className="rounded-t-lg object-cover object-bottom"
        />
        <div className="absolute inset-0 rounded-t-lg bg-black/40" />

        <div className="relative z-10 flex flex-col items-center gap-4 text-white">
          <motion.h2
            className={`${alexBrush.className} text-5xl`}
            initial={{opacity: 0, y: -30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.3}}
            transition={{duration: 0.8, ease: 'easeOut'}}
          >
            When
          </motion.h2>

          <motion.div
            className="flex flex-col items-center gap-2 text-center"
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.3}}
            transition={{duration: 0.8, ease: 'easeOut', delay: 0.2}}
          >
            <p className="text-xl font-semibold">Saturday, November 29th, 2025</p>
            <p className="text-lg">Ceremony begins at 11:00 AM</p>
            <p className="text-sm">Please arrive at 10:45 AM</p>
          </motion.div>
        </div>
      </article>

      {/* Where Article */}
      <article className="relative flex h-[50vh] flex-col items-center justify-center bg-emerald-950">
        <Image
          src="/where.webp"
          alt="Where - Wedding venue location"
          fill
          className="rounded-b-lg object-cover object-bottom"
        />
        <div className="absolute inset-0 rounded-b-lg bg-black/40" />

        <div className="relative z-10 flex flex-col items-center gap-4 text-white">
          <motion.h2
            className={`${alexBrush.className} text-5xl`}
            initial={{opacity: 0, y: -30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.3}}
            transition={{duration: 0.8, ease: 'easeOut'}}
          >
            Where
          </motion.h2>

          <motion.div
            className="flex flex-col items-center gap-2 text-center"
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.3}}
            transition={{duration: 0.8, ease: 'easeOut', delay: 0.2}}
          >
            <p className="text-xl font-semibold">Pyrmont Wedding Registry</p>
            <p className="text-lg">Wharf 10, 52 Pirrama Road</p>
            <p className="text-sm">Pyrmont, NSW 2009</p>
          </motion.div>
        </div>
      </article>

      {/* Eat Article */}
      <article className="relative flex h-[50vh] flex-col items-center justify-center bg-emerald-950">
        <Image
          src="/feast.webp"
          alt="Feast - lunch venue"
          fill
          className="rounded-b-lg object-cover"
        />
        <div className="absolute inset-0 rounded-b-lg bg-black/40" />

        <div className="relative z-10 flex flex-col items-center gap-4 text-white">
          <motion.h2
            className={`${alexBrush.className} text-5xl`}
            initial={{opacity: 0, y: -30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.3}}
            transition={{duration: 0.8, ease: 'easeOut'}}
          >
            Feast
          </motion.h2>

          <motion.div
            className="mx-6 flex flex-col items-center gap-2 text-center"
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.3}}
            transition={{duration: 0.8, ease: 'easeOut', delay: 0.2}}
          >
            <p className="text-xl font-semibold">Jordon's Seafood</p>
            <p className="text-lg">King Street Wharf Darling Harbour, shop 6/32 The Promenade</p>
            <p className="text-sm">Sydney, NSW 2000</p>
          </motion.div>
        </div>
      </article>
    </section>
  )
}
