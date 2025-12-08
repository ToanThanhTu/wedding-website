'use client'

import alexBrush from '@fonts/alexBrush'
import Image from 'next/image'
import FlareIcon from '@mui/icons-material/Flare'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import {motion} from 'motion/react'
import {cn} from '@components/lib/utils'
import QueryLink from '@components/ui/QueryLink'
import {useSearchParams} from 'next/navigation'
import {Suspense} from 'react'

/**
 * Inner component that reads search params for guest name.
 */
function GuestName() {
  const searchParams = useSearchParams()
  const guestName = searchParams.get('guest') || 'Honored Guest'
  return <>{guestName}</>
}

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
        src="/banner/main_mobile.webp"
        alt="Wedding backdrop"
        fill
        sizes="(min-width: 1024px) 0vw, 100vw"
        className={cn('object-cover object-left', 'lg:hidden')}
        priority
      />
      <Image
        src="/banner/main_desktop.webp"
        alt="Wedding backdrop"
        fill
        sizes="(min-width: 1024px) 100vw, 0vw"
        className={cn('hidden object-cover object-left', 'lg:block')}
        priority
      />

      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex flex-col items-center gap-4">
        <motion.p
          className={cn(
            'mx-6 mb-4 text-center text-sm tracking-[0.2em] text-white/90 uppercase',
            'md:mb-6 md:text-base md:tracking-[0.25em]',
          )}
          initial={{opacity: 0, y: -30}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, ease: 'easeOut', delay: 0.2}}
        >
          We invite you to the wedding of
        </motion.p>

        <motion.h1
          className={cn(`${alexBrush.className} text-center text-5xl text-white`, 'md:text-6xl')}
          initial={{opacity: 0, y: -50}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, ease: 'easeOut', delay: 0.4}}
        >
          Thanh Toàn & Catharine
        </motion.h1>

        <div className="flex items-center justify-center gap-4">
          <motion.div
            className="h-0.5 bg-white"
            initial={{width: 0}}
            animate={{width: 100}}
            transition={{duration: 0.8, ease: 'easeOut', delay: 0.6}}
          />

          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{duration: 0.8, ease: 'easeOut', delay: 0.6}}
          >
            <FlareIcon className="mx-auto text-white" fontSize="large" />
          </motion.div>

          <motion.div
            className="h-0.5 bg-white"
            initial={{width: 0}}
            animate={{width: 100}}
            transition={{duration: 0.8, ease: 'easeOut', delay: 0.6}}
          />
        </div>

        <motion.p
          className={cn('text-center text-white', 'md:text-lg')}
          initial={{opacity: 0, y: 50}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, ease: 'easeOut', delay: 0.8}}
        >
          29th December 2025
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col items-center gap-1"
          initial={{opacity: 0, y: 30}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, ease: 'easeOut', delay: 1.0}}
        >
          <p className="text-center text-sm tracking-wider text-white/80 uppercase">Dear</p>
          <p className={cn('text-center text-2xl text-white', 'md:text-4xl')}>
            <Suspense fallback="Honored Guest">
              <GuestName />
            </Suspense>
          </p>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-16 z-10"
        initial={{opacity: 0, y: -20}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.8, ease: 'easeOut', delay: 1.2}}
      >
        <QueryLink
          href="/#about-us"
          className="flex flex-col items-center text-white transition-opacity hover:opacity-70"
        >
          <span className="mb-1 text-sm tracking-wider uppercase">Join us</span>
          <KeyboardArrowDownIcon fontSize="large" />
        </QueryLink>
      </motion.div>
    </section>
  )
}
