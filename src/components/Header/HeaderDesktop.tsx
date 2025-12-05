'use client'

import {cn} from '@components/lib/utils'
import Link from 'next/link'
import {usePathname} from 'next/navigation'

export default function HeaderDesktop() {
  const pathname = usePathname()

  return (
    <div
      className={cn(
        'flex w-full max-w-5xl min-w-xl items-center justify-between px-12',
        'lg:px-16',
        'xl:max-w-7xl',
      )}
    >
      <Link
        href="/"
        className={cn(
          'text-center text-white',
          pathname === '/' && 'text-shadow-nav text-white',
          pathname === '/gallery' && 'text-black',
        )}
      >
        <div className="text-5xl">T+C</div>
        <div className="text-xs">Trevor & Catharine</div>
      </Link>

      <nav>
        <ul
          className={cn(
            'flex gap-6 text-lg font-semibold',
            pathname === '/' && 'text-shadow-nav text-white',
            pathname === '/gallery' && 'text-black',
          )}
        >
          <li>
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link href="/#about-us" className="hover:text-primary transition-colors">
              About Us
            </Link>
          </li>
          <li>
            <Link href="/#location" className="hover:text-primary transition-colors">
              The Event
            </Link>
          </li>
          <li>
            <Link href="/#rsvp" className="hover:text-primary transition-colors">
              RSVP
            </Link>
          </li>
          <li>
            <Link href="/gallery" className="hover:text-primary transition-colors">
              Gallery
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  )
}
