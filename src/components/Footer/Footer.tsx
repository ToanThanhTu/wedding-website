'use client'

import alexBrush from '@fonts/alexBrush'
import QueryLink from '@components/ui/QueryLink'
import FlareIcon from '@mui/icons-material/Flare'
import {motion} from 'motion/react'
import {cn} from '@components/lib/utils'
import {usePathname} from 'next/navigation'

/**
 * Footer section with thank you message, gallery link, and copyright.
 * Features elegant dark background with staggered scroll animations.
 *
 * @component
 * @example
 * ```tsx
 * <Footer />
 * ```
 */
export default function Footer() {
  const pathname = usePathname()

  return (
    <footer className="bg-emerald-950 text-white">
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-6 px-6">
        {/* Decorative divider */}
        <motion.div
          className="flex items-center gap-4"
          initial={{opacity: 0, scaleX: 0}}
          whileInView={{opacity: 1, scaleX: 1}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.8, ease: 'easeOut'}}
        >
          <div className="h-0.5 w-20 bg-white/50" />
          <FlareIcon className="text-white/70" fontSize="small" />
          <div className="h-0.5 w-20 bg-white/50" />
        </motion.div>

        {/* Thank you message */}
        <motion.h2
          className={cn(`${alexBrush.className} text-center text-4xl`, 'md:text-5xl')}
          initial={{opacity: 0, y: -20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.8, ease: 'easeOut', delay: 0.2}}
        >
          Thank You
        </motion.h2>

        <motion.p
          className={cn('text-center text-sm text-white/80', 'md:text-base')}
          initial={{opacity: 0}}
          whileInView={{opacity: 1}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.8, ease: 'easeOut', delay: 0.4}}
        >
          We are so grateful to have you celebrate our special day with us
        </motion.p>

        {/* Gallery link */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.8, ease: 'easeOut', delay: 0.6}}
        >
          {pathname === '/gallery' ? (
            <QueryLink
              href="/"
              className={cn(
                'text-sm underline decoration-white/50 underline-offset-4 transition-colors hover:text-white/70',
                'md:text-base',
              )}
            >
              Back to Invitation
            </QueryLink>
          ) : (
            <QueryLink
              href="/gallery"
              className={cn(
                'text-sm underline decoration-white/50 underline-offset-4 transition-colors hover:text-white/70',
                'md:text-base',
              )}
            >
              View Our Gallery
            </QueryLink>
          )}
        </motion.div>

        {/* Copyright */}
        <motion.p
          className={cn('mt-4 text-xs text-white/50', 'md:text-sm')}
          initial={{opacity: 0}}
          whileInView={{opacity: 1}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.8, ease: 'easeOut', delay: 0.8}}
        >
          © 2025 Trevor & Catharine
        </motion.p>
      </div>
    </footer>
  )
}
