'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'

export default function HomeLink() {
  const pathname = usePathname()

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'})
  }

  return pathname === '/' ? (
    <button onClick={scrollToTop} className="text-shadow-nav">
      Home
    </button>
  ) : (
    <Link href="/" className="text-shadow-nav">
      Home
    </Link>
  )
}
