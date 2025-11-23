'use client'

import {useEffect, useState} from 'react'

/**
 * Tailwind CSS default breakpoints
 */
const breakpoints = {
  'sm': '640px',
  'md': '768px',
  'lg': '1024px',
  'xl': '1280px',
  '2xl': '1536px',
} as const

type Breakpoint = keyof typeof breakpoints

/**
 * Hook to detect if screen matches a media query breakpoint.
 * Supports Tailwind breakpoint names or custom media queries.
 *
 * @param breakpoint - Tailwind breakpoint name ('sm', 'md', 'lg', 'xl', '2xl') or custom media query
 * @returns Boolean indicating if the screen matches the breakpoint
 *
 * @example
 * ```tsx
 * // Using Tailwind breakpoints
 * const isMd = useMediaQuery('md')  // true if screen >= 768px
 * const isLg = useMediaQuery('lg')  // true if screen >= 1024px
 *
 * // Using custom media query
 * const isWide = useMediaQuery('(min-width: 1200px)')
 *
 * // Usage in Motion animations
 * <motion.div
 *   initial={{ height: isMd ? 80 : 60 }}
 * />
 *
 * // Conditional rendering
 * {isMd ? <DesktopLayout /> : <MobileLayout />}
 * ```
 *
 * @remarks
 * - Returns `false` during SSR to prevent hydration mismatches
 * - Automatically adds/removes event listeners
 * - Uses `window.matchMedia()` for optimal performance
 */
export function useMediaQuery(breakpoint: Breakpoint | string): boolean {
  // Convert Tailwind breakpoint to media query string
  const getMediaQuery = (bp: Breakpoint | string): string => {
    if (bp in breakpoints) {
      return `(min-width: ${breakpoints[bp as Breakpoint]})`
    }
    return bp
  }

  const mediaQuery = getMediaQuery(breakpoint)

  // Initialize to false to prevent SSR hydration mismatch
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    // Check if window is available (client-side only)
    if (typeof window === 'undefined') return

    const mediaQueryList = window.matchMedia(mediaQuery)

    // Set initial value
    setMatches(mediaQueryList.matches)

    // Handler for media query changes
    const handleChange = (event: MediaQueryListEvent) => {
      setMatches(event.matches)
    }

    // Modern browsers use addEventListener
    mediaQueryList.addEventListener('change', handleChange)

    // Cleanup function
    return () => {
      mediaQueryList.removeEventListener('change', handleChange)
    }
  }, [mediaQuery])

  return matches
}
