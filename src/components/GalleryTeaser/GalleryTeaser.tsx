'use client'

import {motion} from 'motion/react'
import QueryLink from '@components/ui/QueryLink'
import alexBrush from '@fonts/alexBrush'
import {cn} from '@components/lib/utils'

// Deterministic particle positions to avoid hydration mismatch
const particles = [
  {left: 25, top: 30, duration: 3.5, delay: 0.2},
  {left: 45, top: 55, duration: 4.2, delay: 1.1},
  {left: 65, top: 25, duration: 3.8, delay: 0.7},
  {left: 35, top: 70, duration: 4.5, delay: 1.5},
  {left: 75, top: 45, duration: 3.2, delay: 0.4},
  {left: 55, top: 35, duration: 4.0, delay: 1.8},
  {left: 28, top: 60, duration: 3.6, delay: 0.9},
  {left: 70, top: 65, duration: 4.3, delay: 1.3},
  {left: 40, top: 40, duration: 3.4, delay: 0.6},
  {left: 60, top: 75, duration: 4.1, delay: 1.0},
  {left: 50, top: 28, duration: 3.9, delay: 1.6},
  {left: 30, top: 50, duration: 4.4, delay: 0.3},
]

export default function GalleryTeaser() {
  return (
    <section
      id="gallery-teaser"
      className="relative flex min-h-screen snap-start flex-col items-center justify-center"
    >
      {/* Decorative particles leading to button */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating particles */}
        {particles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-white/30"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Text above button */}
      <motion.p
        className="relative z-10 mb-8 text-sm tracking-[0.3em] text-white/90 uppercase"
        initial={{opacity: 0, y: 20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.8}}
      >
        Explore Our Memories
      </motion.p>

      {/* Main button with rotating broken circle */}
      <QueryLink href="/gallery" className="group relative">
        {/* Rotating broken circle border */}
        <motion.div
          className="absolute inset-0"
          animate={{rotate: 360}}
          transition={{duration: 20, repeat: Infinity, ease: 'linear'}}
        >
          <svg className="h-full w-full" viewBox="0 0 120 120">
            {/* Multiple arc segments with gaps */}
            <circle
              cx="60"
              cy="60"
              r="55"
              fill="none"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="1"
              strokeDasharray="40 20 60 15 30 25 50 20"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {/* Second rotating ring (opposite direction) */}
        <motion.div
          className="absolute inset-0"
          animate={{rotate: -360}}
          transition={{duration: 15, repeat: Infinity, ease: 'linear'}}
        >
          <svg className="h-full w-full" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="48"
              fill="none"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="0.5"
              strokeDasharray="25 30 45 20 35 40"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {/* Inner glow on hover */}
        <motion.div
          className="absolute inset-4 rounded-full bg-white/0 transition-all duration-500 group-hover:bg-white/5"
          whileHover={{scale: 1.05}}
        />

        {/* Button content */}
        <motion.div
          className={cn(
            'relative z-10 flex h-32 w-32 flex-col items-center justify-center text-white',
            'md:h-40 md:w-40',
          )}
          initial={{opacity: 0, scale: 0.8}}
          whileInView={{opacity: 1, scale: 1}}
          viewport={{once: true}}
          transition={{duration: 0.8, delay: 0.2}}
          whileHover={{scale: 1.02}}
        >
          <span className={cn(alexBrush.className, 'text-3xl', 'md:text-4xl')}>Gallery</span>
          <motion.span
            className="mt-1 text-xs text-white/80"
            initial={{opacity: 0}}
            whileInView={{opacity: 1}}
            viewport={{once: true}}
            transition={{delay: 0.5}}
          >
            View Photos →
          </motion.span>
        </motion.div>
      </QueryLink>

      {/* Subtle pulse effect behind button */}
      <motion.div
        className="absolute h-40 w-40 rounded-full bg-white/5 md:h-48 md:w-48"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.05, 0.1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </section>
  )
}
