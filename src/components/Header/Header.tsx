'use client'

import HomeLink from '@components/Header/HomeLink'
import {cn} from '@components/lib/utils'
import {motion} from 'motion/react'
import Link from 'next/link'

export default function Header() {
  return (
    <motion.header className={cn('fixed top-0 flex w-full items-center justify-center py-8')}>
      <Link href="/" className={cn('hidden')}>
        Trevor & Catharine
      </Link>

      <nav>
        <ul className={cn('flex gap-2')}>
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
