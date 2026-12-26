import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google'
import React from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import './globals.css'

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display' })
const body = Instrument_Sans({ subsets: ['latin'], variable: '--font-body' })

const description =
  'Samir Amin is a founding AI/ML engineer at Weave working on LLM routing, reinforcement learning environments, and post-training.'

export const metadata: Metadata = {
  metadataBase: new URL('https://aminsamir45.github.io'),
  title: { default: 'Samir Amin', template: '%s | Samir Amin' },
  description,
  authors: [{ name: 'Samir Amin' }],
  openGraph: { title: 'Samir Amin', description, images: ['/photos/portrait.jpg'] },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3f7f6' },
    { media: '(prefers-color-scheme: dark)', color: '#0d1b19' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main" className="wrap">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
