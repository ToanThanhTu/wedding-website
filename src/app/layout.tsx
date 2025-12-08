import type {Metadata} from 'next'
import './globals.css'
import {ReactNode, Suspense} from 'react'
import {Header} from '@components/Header'
import baskervville from '@fonts/baskervville'

export const metadata: Metadata = {
  title: 'Trevor and Catharine Wedding Ceremony',
  description: 'Trevor and Catharine Wedding Ceremony in Sydney, 29th November 2025',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${baskervville.className} antialiased`}>
        <Suspense>
          <Header />
        </Suspense>
        {children}
      </body>
    </html>
  )
}
