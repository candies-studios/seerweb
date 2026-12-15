import { useEffect, useState } from 'react'
import { Chevron, Close, Menu, Moon, Phone, Sun } from './icons.jsx'
import { useTheme } from '../theme.jsx'
import { asset } from './sections/content.js'
import './Navbar.css'

const links = [
  { label: 'Platforms', href: '#platforms', hasMenu: true },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#editions' },
  { label: 'Industries', href: '#industries' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // The bar gains a shadow once the page scrolls under it.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="offer">
        <p>
          <strong>Free 7-day TallyPrime trial</strong>
          <span className="offer__sep" aria-hidden="true">·</span>
          <span className="offer__more">Upgrading from Tally ERP 9? We migrate your data safely.</span>
          <a href="#contact">Claim your trial →</a>
        </p>
        <a className="offer__phone" href="tel:+912262466246">+91-22-62466246</a>
      </div>

      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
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
          <a className="nav__call" href="tel:+912262466246" aria-label="Call +91-22-62466246">
            <Phone />
            <span>Call us</span>
          </a>
          <button
            className="nav__theme"
            type="button"
            onClick={toggle}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={dark ? 'Light theme' : 'Dark theme'}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a className="btn btn--brand nav__cta" href="#contact">Book a free demo</a>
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
              Book a free demo
            </a>
          </div>
        )}
      </header>
    </>
  )
}
