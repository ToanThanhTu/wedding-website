'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'

/**
 * Smart home navigation link that scrolls to top if on homepage,
 * or navigates to homepage if on other pages.
 *
 * @component
 * @example
 * ```tsx
 * <HomeLink />
 * ```
 */
export default function HomeLink() {
  const pathname = usePathname()

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'})
  }

  return pathname === '/' ? (
    <button onClick={scrollToTop} className="text-shadow-nav text-lg">
      Home
    </button>
  ) : (
    <Link href="/" className="text-shadow-nav text-lg">
      Home
    </Link>
  )
}
