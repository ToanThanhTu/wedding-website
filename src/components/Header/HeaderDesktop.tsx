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
            'flex gap-6 text-xl font-semibold',
            pathname === '/' && 'text-shadow-nav text-white',
            pathname === '/gallery' && 'text-black',
          )}
        >
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/gallery">Gallery</Link>
          </li>
        </ul>
      </nav>
    </div>
  )
}
