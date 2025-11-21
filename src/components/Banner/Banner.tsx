'use client'

import alexBrush from '@fonts/alexBrush'
import Image from 'next/image'
import FlareIcon from '@mui/icons-material/Flare'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import {motion} from 'motion/react'
import {cn} from '@components/lib/utils'

/**
 * Hero banner section with couple's names and wedding details.
 * Features full-screen background image with animated text elements and scroll prompt.
 *
 * @component
 * @example
 * ```tsx
 * <Banner />
 * ```
 */
export default function Banner() {
  return (
    <section className="relative flex h-screen flex-col items-center justify-center">
      <Image
        src="/main_mobile.webp"
        alt="Wedding backdrop"
        fill
        className={cn('rounded-b-lg object-cover object-left', 'lg:hidden')}
        priority
      />
      <Image
        src="/main_desktop.webp"
        alt="Wedding backdrop"
        fill
        className={cn('hidden rounded-b-lg object-cover object-left', 'lg:block')}
        priority
      />

      <div className="absolute inset-0 rounded-b-lg bg-black/40" />

      <div className="relative z-10 flex flex-col items-center gap-0">
        <motion.h1
          className={cn(`${alexBrush.className} text-5xl text-white`, 'md:text-6xl')}
          initial={{opacity: 0, y: -50}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, ease: 'easeOut'}}
        >
          Trevor & Catharine
        </motion.h1>

        <div className="flex items-center justify-center gap-4">
          <motion.div
            className="h-0.5 bg-white"
            initial={{width: 0}}
            animate={{width: 100}}
            transition={{duration: 0.8, ease: 'easeOut', delay: 0.3}}
          />

          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{duration: 0.8, ease: 'easeOut'}}
          >
            <FlareIcon className="mx-auto text-white" fontSize="large" />
          </motion.div>

          <motion.div
            className="h-0.5 bg-white"
            initial={{width: 0}}
            animate={{width: 100}}
            transition={{duration: 0.8, ease: 'easeOut', delay: 0.3}}
          />
        </div>

        <motion.p
          className={cn('mt-4 text-center text-white', 'md:text-lg')}
          initial={{opacity: 0, y: 50}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, ease: 'easeOut'}}
        >
          29th November 2025 | Pyrmont Wharf 10
        </motion.p>
      </div>

      <motion.button
        className="absolute bottom-16 z-10 flex flex-col items-center text-white transition-opacity hover:opacity-70"
        initial={{opacity: 0, y: -20}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.8, ease: 'easeOut', delay: 0.8}}
        onClick={() => {
          window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth',
          })
        }}
      >
        <span className="mb-1 text-sm tracking-wider uppercase">Join us</span>
        <KeyboardArrowDownIcon fontSize="large" />
      </motion.button>
    </section>
  )
}
