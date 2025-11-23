'use client'

import {cn} from '@components/lib/utils'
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
 * <RSVPMobile />
 * ```
 */
export default function RSVPMobile() {
  return (
    <section
      className={cn(
        "relative flex min-h-screen flex-col items-center justify-center gap-16 bg-[url('/leaves-background-home.webp')] bg-cover bg-center bg-no-repeat py-20",
        'md:py-28',
      )}
    >
      <div className="absolute inset-0 bg-black/5" />

      <div className={cn('relative z-10 mx-6 flex flex-col gap-4', 'md:gap-6')}>
        <motion.div
          className="w-full rounded-lg bg-white px-6 py-4 shadow-sm outline-1 outline-gray-200"
          initial={{opacity: 0, y: -30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.8, ease: 'easeOut'}}
        >
          <h2 className={cn(`${alexBrush.className} text-3xl`)}>Celebrate Our Special Day</h2>
        </motion.div>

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
