'use client'

import {cn} from '@components/lib/utils'
import MusicPlayer from '@components/MusicPlayer/MusicPlayer'
import QueryLink from '@components/ui/QueryLink'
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
      <QueryLink
        href="/"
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
            <QueryLink href="/" className="hover:text-primary transition-colors">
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
  )
}
