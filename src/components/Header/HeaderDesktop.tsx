'use client'

import {cn} from '@components/lib/utils'
import MusicPlayer from '@components/MusicPlayer/MusicPlayer'
import QueryLink from '@components/ui/QueryLink'
import {usePathname} from 'next/navigation'
import {motion, useMotionValueEvent, useScroll} from 'motion/react'
import {useState} from 'react'

export default function HeaderDesktop() {
  const {scrollY} = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 100)
  })

  return (
    <motion.header
      initial={{opacity: 0, y: -50}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.5, ease: 'easeOut'}}
      className={cn(
        'fixed top-0 z-50 flex w-full items-center justify-center py-8 transition-all duration-300',
        scrolled && 'bg-white/10 backdrop-blur-sm',
      )}
    >
      <div
        className={cn(
          'flex w-full max-w-5xl min-w-xl items-center justify-between px-12',
          'lg:px-16',
          'xl:max-w-7xl',
        )}
      >
        <QueryLink
          href="/#home"
          className={cn(
            'text-center text-white',
            pathname === '/' && 'text-shadow-nav text-white',
            pathname === '/gallery' && 'text-black',
          )}
        >
          <div className="text-5xl">T+C</div>
          <div className="text-xs">Toàn & Catharine</div>
        </QueryLink>

        <nav className="flex items-center gap-6">
          <ul
            className={cn(
              'flex gap-6 text-lg font-semibold',
              pathname === '/' && 'text-shadow-nav text-white',
              pathname === '/gallery' && 'text-black',
            )}
          >
            <li>
              <QueryLink href="/#home" className="hover:text-primary transition-colors">
                Home
              </QueryLink>
            </li>
            <li>
              <QueryLink href="/#about-us" className="hover:text-primary transition-colors">
                About Us
              </QueryLink>
            </li>
            <li>
              <QueryLink href="/#location" className="hover:text-primary transition-colors">
                The Event
              </QueryLink>
            </li>
            <li>
              <QueryLink href="/#rsvp" className="hover:text-primary transition-colors">
                RSVP
              </QueryLink>
            </li>
            <li>
              <QueryLink href="/gallery" className="hover:text-primary transition-colors">
                Gallery
              </QueryLink>
            </li>
          </ul>
          <MusicPlayer
            className={cn(
              pathname === '/' && 'text-shadow-nav text-white',
              pathname === '/gallery' && 'text-black',
            )}
          />
        </nav>
      </div>
    </motion.header>
  )
}
