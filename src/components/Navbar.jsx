import { useEffect, useState } from 'react'
import { Chevron, Close, Menu } from './icons.jsx'
import { asset } from './sections/content.js'
import './Navbar.css'

const links = [
  { label: 'Platforms', href: '#platforms', hasMenu: true },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Industries', href: '#industries' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className="nav">
      {/* The Seerweb logo has a dark wordmark, so it sits on its own white chip. */}
      <a className="nav__brand" href="#main" aria-label="Seerweb home">
        <img className="nav__logo" src={asset('seerweb-logo.webp')} alt="Seerweb ERP Solution Pvt. Ltd." width="48" height="56" />
      </a>

      <nav className="nav__pill" aria-label="Primary">
        <ul>
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href}>
                {link.label}
                {link.hasMenu && <Chevron className="nav__chev" />}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="nav__actions">
        <a className="btn btn--light nav__cta" href="#contact">Enquire Now</a>
        <button
          className="nav__burger"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="nav__sheet">
          <ul>
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn--brand nav__sheet-cta" href="#contact" onClick={() => setOpen(false)}>
            Enquire Now
          </a>
        </div>
      )}
    </header>
  )
}
