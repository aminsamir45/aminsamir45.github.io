'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { RESUME } from '@/data'

const pages = [
  { name: 'Bio', href: '/bio/' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Open source', href: '/open-source/' },
  { name: 'Blog', href: '/blog/' },
]

export default function Header() {
  const path = usePathname().replace(/\/?$/, '/')
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" className="brand">Samir Amin</Link>
        <nav aria-label="Main">
          {pages.map((p) => (
            <Link key={p.href} href={p.href} aria-current={path === p.href ? 'page' : undefined}>
              {p.name}
            </Link>
          ))}
          <a href={RESUME} target="_blank" rel="noopener noreferrer">Resume</a>
        </nav>
      </div>
    </header>
  )
}
