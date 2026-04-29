import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'RouteReach Local – Shared Postcard Advertising for Small Businesses',
  description:
    'Affordable local mailbox exposure for small businesses. Get your business featured on a shared postcard mailed to targeted homeowners. One business per category.',
  // Future: add openGraph, twitter card, and favicon metadata here
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
