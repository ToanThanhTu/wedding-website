'use client'

import {cn} from '@components/lib/utils'
import MusicPlayer from '@components/MusicPlayer/MusicPlayer'
import QueryLink from '@components/ui/QueryLink'
import {AnimatePresence, motion, useMotionValueEvent, useScroll} from 'motion/react'
import {usePathname} from 'next/navigation'
import {useState} from 'react'

export default function HeaderMobile() {
  const {scrollY} = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  // Determine text color based on pathname and menu open state
  let textColor = 'text-white'
  if (pathname === '/gallery') {
    textColor = isOpen ? 'text-white' : 'text-black'
  }

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 100)
  })

  return (
    <>
      <motion.header
        initial={{opacity: 0, y: -50}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.5, ease: 'easeOut'}}
        className={cn(
          'fixed top-0 z-50 flex w-full items-center justify-center py-8 transition-all duration-300',
          scrolled && !isOpen && 'bg-white/10 backdrop-blur-sm',
        )}
      >
        <div className="flex w-full items-center justify-between px-6">
          {/* Logo */}
          <QueryLink href="/#home" className={cn('text-center', textColor)}>
            <div className="text-3xl">T+C</div>
            <div className="text-xs">Toàn & Catharine</div>
          </QueryLink>

          <div className="flex items-center gap-4">
            {/* Music Player */}
            <MusicPlayer className={textColor} />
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
                    ? {
                        rotate: 45,
                        y: 8,
                        transition: {duration: 0.3, ease: 'easeOut'},
                        color: '#fafafa',
                      }
                    : {
                        rotate: 0,
                        y: 0,
                        transition: {duration: 0.3, ease: 'easeOut'},
                        color: pathname === '/gallery' ? '#000' : '#fafafa',
                      }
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
                    ? {
                        rotate: -45,
                        y: -8,
                        transition: {duration: 0.3, ease: 'easeOut'},
                        color: '#fafafa',
                      }
                    : {
                        rotate: 0,
                        y: 0,
                        transition: {duration: 0.3, ease: 'easeOut'},
                        color: pathname === '/gallery' ? '#000' : '#fafafa',
                      }
                }
              />
            </button>
          </div>
        </div>
      </motion.header>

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
                  <QueryLink
                    href="/#home"
                    className="hover:text-primary text-2xl font-semibold transition-colors"
                    onClick={closeMenu}
                  >
                    Home
                  </QueryLink>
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
                  <QueryLink
                    href="/#about-us"
                    className="hover:text-primary text-2xl font-semibold transition-colors"
                    onClick={closeMenu}
                  >
                    About Us
                  </QueryLink>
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
                  <QueryLink
                    href="/#location"
                    className="hover:text-primary text-2xl font-semibold transition-colors"
                    onClick={closeMenu}
                  >
                    The Event
                  </QueryLink>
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
                  <QueryLink
                    href="/#rsvp"
                    className="hover:text-primary text-2xl font-semibold transition-colors"
                    onClick={closeMenu}
                  >
                    RSVP
                  </QueryLink>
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
                  <QueryLink
                    href="/gallery"
                    className="hover:text-primary text-2xl font-semibold transition-colors"
                    onClick={closeMenu}
                  >
                    Gallery
                  </QueryLink>
                </motion.li>
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
