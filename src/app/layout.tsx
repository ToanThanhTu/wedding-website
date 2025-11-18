import Geist from '@fonts/geist'
import type {Metadata} from 'next'
import './globals.css'
import {ReactNode} from 'react'
import {Header} from '@components/Header'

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
      <body className={`${Geist.sans.variable} ${Geist.mono.variable} antialiased`}>
        <Header />
        {children}
      </body>
    </html>
  )
}
