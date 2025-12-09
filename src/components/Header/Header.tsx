'use client'

import HeaderDesktop from '@components/Header/HeaderDesktop'
import HeaderMobile from '@components/Header/HeaderMobile'
import {useMediaQuery} from '@hooks/useMediaQuery'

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
  const isMd = useMediaQuery('md')

  return isMd ? <HeaderDesktop /> : <HeaderMobile />
}
