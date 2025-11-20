'use client'

import RSVPForm from '@components/RSVP/Form'
import alexBrush from '@fonts/alexBrush'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import {motion} from 'motion/react'

/**
 * RSVP section with form and scroll-to-location button.
 * Features leaves background image with scroll-triggered animations.
 *
 * @component
 * @example
 * ```tsx
 * <RSVP />
 * ```
 */
export default function RSVP() {
  return (
    <section className="relative flex min-h-screen flex-col justify-between gap-6 bg-[url('/leaves-background.jpg')] bg-cover bg-center bg-no-repeat py-20 md:bg-contain">
      <div className="absolute inset-0 bg-white/70" />

      <div className="relative z-10 mx-6 flex flex-col gap-12">
        <motion.h2
          className={`${alexBrush.className} text-center text-4xl`}
          initial={{opacity: 0, y: -30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.8, ease: 'easeOut'}}
        >
          Celebrate Our Special Day
        </motion.h2>

        <motion.div
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.8, ease: 'easeOut', delay: 0.2}}
        >
          <RSVPForm />
        </motion.div>
      </div>

      <motion.button
        className="relative z-10 flex flex-col items-center transition-opacity hover:opacity-70"
        initial={{opacity: 0, y: -20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.3}}
        transition={{duration: 0.8, ease: 'easeOut', delay: 1}}
        onClick={() => {
          const nextSection = document.querySelector('#location')
          if (nextSection) {
            nextSection.scrollIntoView({behavior: 'smooth'})
          }
        }}
      >
        <span className="mb-1 text-sm tracking-wider">Location</span>
        <KeyboardArrowDownIcon fontSize="large" />
      </motion.button>
    </section>
  )
}
