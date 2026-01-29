import React from "react"
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ subsets: ["latin"], variable: '--font-serif' });
const inter = Inter({ subsets: ["latin"], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Irfan Meat Shop - Fresh & Quality Mutton',
  description: 'Rozana taaza mutton, haqeeqa ka mutton aur bakra available. Order fresh quality mutton directly on WhatsApp.',
  keywords: ['mutton', 'bakra', 'meat shop', 'halal meat', 'fresh mutton', 'haqeeqa mutton'],
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#7f1d1d',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
