import { useEffect, useState } from 'react'
import logoMark from '../assets/logo-mark.png'
import AppLink from './AppLink'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/#courses', label: 'Courses' },
  { href: '/#why', label: 'Why Us' },
  { href: '/#founder', label: 'Founders' },
  { href: '/#testimonials', label: 'Student stories' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('nav-open', menuOpen)
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('nav-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="nav">
        <AppLink href="/" className="brand" onClick={closeMenu}>
          <img className="mark" src={logoMark} alt="" />
          <span>MN Tech Academy</span>
        </AppLink>
        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <div className="nav-end">
          <AppLink href="/enroll" className="nav-cta" onClick={closeMenu}>Enroll now</AppLink>
          <button
            type="button"
            className={`nav-toggle${menuOpen ? ' is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        className={`nav-backdrop${menuOpen ? ' is-open' : ''}`}
        hidden={!menuOpen}
        onClick={closeMenu}
      />
      <nav
        id="mobile-nav"
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile"
        hidden={!menuOpen}
      >
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
        ))}
        <AppLink href="/enroll" className="btn-primary" onClick={closeMenu}>
          Enroll now <span aria-hidden="true">→</span>
        </AppLink>
      </nav>
    </header>
  )
}
