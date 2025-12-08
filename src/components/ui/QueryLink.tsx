'use client'

import Link from 'next/link'
import {useSearchParams} from 'next/navigation'
import {ComponentProps, Suspense} from 'react'

type QueryLinkProps = ComponentProps<typeof Link>

/**
 * Inner component that reads search params and builds the URL with guest parameter.
 */
function QueryLinkInner({href, ...props}: QueryLinkProps) {
  const searchParams = useSearchParams()
  const guest = searchParams.get('guest')

  // Build URL with guest parameter preserved
  let url = href.toString()

  if (guest) {
    // Parse the URL to handle hash fragments correctly
    // Query params must come before the hash: /path?query=value#hash
    const hashIndex = url.indexOf('#')

    if (hashIndex !== -1) {
      // URL has a hash - insert query param before it
      const pathPart = url.substring(0, hashIndex)
      const hashPart = url.substring(hashIndex)
      const separator = pathPart.includes('?') ? '&' : '?'
      url = `${pathPart}${separator}guest=${encodeURIComponent(guest)}${hashPart}`
    } else {
      // No hash - append query param normally
      const separator = url.includes('?') ? '&' : '?'
      url = `${url}${separator}guest=${encodeURIComponent(guest)}`
    }
  }

  return <Link href={url} {...props} />
}

/**
 * Link component that preserves the `guest` query parameter across navigation.
 * Use this instead of Next.js Link for internal navigation to maintain guest context.
 * Wrapped in Suspense to support static generation.
 */
export default function QueryLink(props: QueryLinkProps) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <QueryLinkInner {...props} />
    </Suspense>
  )
}
