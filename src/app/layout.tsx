import type {Metadata} from 'next'
import './globals.css'
import {ReactNode, Suspense} from 'react'
import {Header} from '@components/Header'
import baskervville from '@fonts/baskervville'

export const metadata: Metadata = {
  title: 'Toàn and Catharine Wedding Invitation',
  description:
    'Toàn and Catharine Wedding Ceremony and Party in Rạch Giá, Việt Nam, 29th December 2025',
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
