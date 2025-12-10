'use client'

import {cn} from '@components/lib/utils'
import RSVPForm from '@components/RSVP/Form'
import alexBrush from '@fonts/alexBrush'
import {motion} from 'motion/react'

/**
 * RSVP section with form.
 * Background is provided by parent wrapper for seamless scrolling with GalleryTeaser.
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
        'relative flex min-h-screen snap-start flex-col items-center justify-center py-20',
        'md:py-28',
      )}
    >
      <div className={cn('relative z-10 mx-6 flex flex-col gap-4', 'md:gap-6')}>
        <motion.div
          className="w-full rounded-xl border bg-white/20 px-6 py-4 shadow-sm backdrop-blur-sm"
          initial={{opacity: 0, y: -30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.8, ease: 'easeOut'}}
        >
          <h2 className={cn(alexBrush.className, 'text-secondary text-2xl', 'md:text-3xl')}>
            Celebrate Our Special Day
          </h2>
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
    </section>
  )
}
