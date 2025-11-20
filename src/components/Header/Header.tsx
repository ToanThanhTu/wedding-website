'use client'

import HomeLink from '@components/Header/HomeLink'
import {cn} from '@components/lib/utils'
import {motion, useMotionValueEvent, useScroll} from 'motion/react'
import Link from 'next/link'
import {useState} from 'react'

/**
 * Sticky navigation header that hides on scroll down and appears on scroll up.
 * Adds blur background effect after scrolling past threshold.
 *
 * @component
 * @example
 * ```tsx
 * <Header />
 * ```
 */
export default function Header() {
  const {scrollY} = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    if (latest > previous && latest > 20) {
      setHidden(true)
    } else {
      setHidden(false)
    }

    setScrolled(latest > 100)
  })

  return (
    <motion.header
      initial={{opacity: 0, y: -50}}
      animate={hidden ? 'hidden' : 'visible'}
      variants={{
        visible: {opacity: 1, y: 0},
        hidden: {opacity: 0, y: '-100%'},
      }}
      transition={{duration: 0.5, ease: 'easeOut'}}
      className={cn(
        'fixed top-0 z-50 flex w-full items-center justify-center py-8 transition-all duration-300',
        scrolled && 'bg-white/10 backdrop-blur-sm',
      )}
    >
      <Link href="/" className={cn('hidden')}>
        Trevor & Catharine
      </Link>

      <nav>
        <ul className={cn('text-shadow-nav flex gap-2 text-lg font-semibold text-white')}>
          <li>
            <HomeLink />
          </li>
          <div>|</div>
          <li>
            <Link href="/gallery">Gallery</Link>
          </li>
        </ul>
      </nav>
    </motion.header>
  )
}
