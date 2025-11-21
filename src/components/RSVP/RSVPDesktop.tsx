'use client'

import {cn} from '@components/lib/utils'
import {motion} from 'motion/react'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import RSVPForm from '@components/RSVP/Form'
import Image from 'next/image'
import alexBrush from '@fonts/alexBrush'

// Reusable animation variants
const fadeInVariant = {
  initial: {opacity: 0},
  animate: {opacity: 1},
}

const slideFromDirection = (direction: 'up' | 'down' | 'left' | 'right', distance = 40) => ({
  initial: {
    opacity: 0,
    x: direction === 'left' ? -distance : direction === 'right' ? distance : 0,
    y: direction === 'up' ? -distance : direction === 'down' ? distance : 0,
  },
  animate: {
    opacity: 1,
    x: 0,
    y: 0,
  },
})

const createTransition = (delay: number) => ({
  duration: 0.8,
  ease: 'easeOut' as const,
  delay,
})

const viewportConfig = {
  once: true,
  amount: 0.2,
  margin: '0px 0px -100px 0px', // Trigger animation when section is 100px from bottom of viewport
}

export default function RSVPDesktop() {
  return (
    <section
      className={cn(
        "relative flex min-h-screen flex-col items-center justify-center gap-16 bg-[url('/leaves-background-home.webp')] bg-cover bg-center bg-no-repeat py-28",
      )}
    >
      <div className={cn('flex max-w-4xl gap-6', 'xl:max-w-5xl', '2xl:max-w-6xl')}>
        {/* Left side */}
        <div className="flex flex-2 flex-col gap-6">
          {/* Header - slides down from top */}
          <motion.div
            className="w-full rounded-lg bg-white px-6 py-4 shadow-md"
            initial={slideFromDirection('up', 30).initial}
            whileInView={slideFromDirection('up', 30).animate}
            viewport={viewportConfig}
            transition={createTransition(0)}
          >
            <h2 className={cn(`${alexBrush.className} text-5xl`)}>Celebrate Our Special Day</h2>
          </motion.div>

          <div className="flex gap-6">
            {/* Left image - slides right towards form */}
            <motion.div
              className="w-40 flex-1"
              initial={slideFromDirection('left', 40).initial}
              whileInView={slideFromDirection('left', 40).animate}
              viewport={viewportConfig}
              transition={createTransition(0.2)}
            >
              <Image
                src="/rsvp-1.webp"
                alt="When"
                width={500}
                height={750}
                className="h-full rounded-lg object-cover shadow-md"
              />
            </motion.div>

            {/* Form - fades in only */}
            <motion.div
              className="flex-1"
              initial={fadeInVariant.initial}
              whileInView={fadeInVariant.animate}
              viewport={viewportConfig}
              transition={createTransition(0.4)}
            >
              <RSVPForm />
            </motion.div>
          </div>

          {/* Bottom image - slides up from bottom */}
          <motion.div
            initial={slideFromDirection('down', 30).initial}
            whileInView={slideFromDirection('down', 30).animate}
            viewport={viewportConfig}
            transition={createTransition(0.6)}
          >
            <Image
              src="/rsvp-4.webp"
              alt="When"
              width={750}
              height={500}
              className="rounded-lg object-cover shadow-md"
            />
          </motion.div>
        </div>

        {/* Right side */}
        <div className="flex flex-1 flex-col gap-6">
          {/* Top right image - slides left towards form */}
          <motion.div
            className="grow"
            initial={slideFromDirection('right', 40).initial}
            whileInView={slideFromDirection('right', 40).animate}
            viewport={viewportConfig}
            transition={createTransition(0.3)}
          >
            <Image
              src="/rsvp-2.webp"
              alt="When"
              width={500}
              height={750}
              className="h-full rounded-lg object-cover shadow-md"
            />
          </motion.div>

          {/* Bottom right image - slides left towards form */}
          <motion.div
            className="grow"
            initial={slideFromDirection('right', 40).initial}
            whileInView={slideFromDirection('right', 40).animate}
            viewport={viewportConfig}
            transition={createTransition(0.5)}
          >
            <Image
              src="/rsvp-3.webp"
              alt="When"
              width={500}
              height={750}
              className="h-full rounded-lg object-cover shadow-md"
            />
          </motion.div>
        </div>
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
        <span className="mb-1 tracking-wider">Location</span>
        <KeyboardArrowDownIcon fontSize="large" />
      </motion.button>
    </section>
  )
}
