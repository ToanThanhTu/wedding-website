'use client'

import {cn} from '@components/lib/utils'
import {AnimatePresence, motion} from 'motion/react'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useState} from 'react'

export default function HeaderMobile() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  // Determine text color based on pathname
  const textColor =
    pathname === '/' ? 'text-white' : pathname === '/gallery' ? 'text-black' : 'text-white'

  return (
    <div className="flex w-full items-center justify-end px-6">
      {/* Hamburger Button */}
      <button
        onClick={toggleMenu}
        className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5"
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        {/* Top Line */}
        <motion.div
          className={cn('h-0.5 w-6 rounded-full bg-current', textColor)}
          animate={
            isOpen
              ? {rotate: 45, y: 8, transition: {duration: 0.3, ease: 'easeOut'}}
              : {rotate: 0, y: 0, transition: {duration: 0.3, ease: 'easeOut'}}
          }
        />

        {/* Middle Line */}
        <motion.div
          className={cn('h-0.5 w-6 rounded-full bg-current', textColor)}
          animate={
            isOpen
              ? {opacity: 0, transition: {duration: 0.2}}
              : {opacity: 1, transition: {duration: 0.2, delay: 0.1}}
          }
        />

        {/* Bottom Line */}
        <motion.div
          className={cn('h-0.5 w-6 rounded-full bg-current', textColor)}
          animate={
            isOpen
              ? {rotate: -45, y: -8, transition: {duration: 0.3, ease: 'easeOut'}}
              : {rotate: 0, y: 0, transition: {duration: 0.3, ease: 'easeOut'}}
          }
        />
      </button>

      {/* Full Screen Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              transition={{duration: 0.3}}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md"
              onClick={closeMenu}
            />

            {/* Menu Panel */}
            <motion.nav
              initial={{opacity: 0, scale: 0.95}}
              animate={{opacity: 1, scale: 1}}
              exit={{opacity: 0, scale: 0.95}}
              transition={{duration: 0.3, ease: 'easeOut'}}
              className="fixed inset-0 z-40 flex items-center justify-center"
              onClick={closeMenu}
            >
              <ul
                className="flex flex-col items-center gap-6 text-white"
                onClick={(e) => e.stopPropagation()}
              >
                <motion.li
                  initial={{opacity: 0, y: 20}}
                  animate={{opacity: 1, y: 0}}
                  transition={{delay: 0.1, duration: 0.3}}
                >
                  <Link
                    href="/"
                    className="hover:text-primary text-2xl font-semibold transition-colors"
                    onClick={closeMenu}
                  >
                    Home
                  </Link>
                </motion.li>

                <motion.div
                  initial={{opacity: 0, scale: 0}}
                  animate={{opacity: 1, scale: 1}}
                  transition={{delay: 0.15, duration: 0.3}}
                  className="h-px w-24 bg-white/30"
                />

                <motion.li
                  initial={{opacity: 0, y: 20}}
                  animate={{opacity: 1, y: 0}}
                  transition={{delay: 0.2, duration: 0.3}}
                >
                  <Link
                    href="/#about-us"
                    className="hover:text-primary text-2xl font-semibold transition-colors"
                    onClick={closeMenu}
                  >
                    About Us
                  </Link>
                </motion.li>

                <motion.div
                  initial={{opacity: 0, scale: 0}}
                  animate={{opacity: 1, scale: 1}}
                  transition={{delay: 0.25, duration: 0.3}}
                  className="h-px w-24 bg-white/30"
                />

                <motion.li
                  initial={{opacity: 0, y: 20}}
                  animate={{opacity: 1, y: 0}}
                  transition={{delay: 0.3, duration: 0.3}}
                >
                  <Link
                    href="/#location"
                    className="hover:text-primary text-2xl font-semibold transition-colors"
                    onClick={closeMenu}
                  >
                    The Event
                  </Link>
                </motion.li>

                <motion.div
                  initial={{opacity: 0, scale: 0}}
                  animate={{opacity: 1, scale: 1}}
                  transition={{delay: 0.35, duration: 0.3}}
                  className="h-px w-24 bg-white/30"
                />

                <motion.li
                  initial={{opacity: 0, y: 20}}
                  animate={{opacity: 1, y: 0}}
                  transition={{delay: 0.4, duration: 0.3}}
                >
                  <Link
                    href="/#rsvp"
                    className="hover:text-primary text-2xl font-semibold transition-colors"
                    onClick={closeMenu}
                  >
                    RSVP
                  </Link>
                </motion.li>

                <motion.div
                  initial={{opacity: 0, scale: 0}}
                  animate={{opacity: 1, scale: 1}}
                  transition={{delay: 0.45, duration: 0.3}}
                  className="h-px w-24 bg-white/30"
                />

                <motion.li
                  initial={{opacity: 0, y: 20}}
                  animate={{opacity: 1, y: 0}}
                  transition={{delay: 0.5, duration: 0.3}}
                >
                  <Link
                    href="/gallery"
                    className="hover:text-primary text-2xl font-semibold transition-colors"
                    onClick={closeMenu}
                  >
                    Gallery
                  </Link>
                </motion.li>
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
