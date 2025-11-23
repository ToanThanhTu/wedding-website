'use client'

import {cn} from '@components/lib/utils'
import Link from 'next/link'
import {usePathname} from 'next/navigation'

export default function HeaderMobile() {
  const pathname = usePathname()

  return (
    <nav>
      <ul
        className={cn(
          'flex gap-2 text-lg font-semibold',
          pathname === '/' && 'text-shadow-nav text-white',
          pathname === '/gallery' && 'text-black',
        )}
      >
        <li>
          <Link href="/" className="text-lg">
            Home
          </Link>
        </li>
        <div>|</div>
        <li>
          <Link href="/gallery" className="text-lg">
            Gallery
          </Link>
        </li>
      </ul>
    </nav>
  )
}
