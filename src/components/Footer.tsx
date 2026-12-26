import React from 'react'
import { links } from '@/data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          <p>Want to collaborate, or just chat?</p>
          <a className="email" href="mailto:aminsamir45@gmail.com">aminsamir45@gmail.com</a>
        </div>
        <ul>
          {links.map((l) => (
            <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
