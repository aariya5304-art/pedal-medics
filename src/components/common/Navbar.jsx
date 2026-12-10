import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/navLinks.js'
import MobileMenu from './MobileMenu.jsx'

function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    const close = () => setOpen(false)
    const onKey = (e) => {
      const toggle = document.querySelector('.menu-toggle')
      if (e.key !== 'Escape' || toggle?.getAttribute('aria-expanded') !== 'true') return
      setOpen(false)
      toggle.focus()
    }
    window.addEventListener('keydown', onKey)
    // Browser back/forward also closes the menu
    window.addEventListener('popstate', close)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('popstate', close)
    }
  }, [])

  return (
    <header className="site-header">
      <div className="container navbar">
        <Link to="/" className="brand" onClick={close}>
          <img src="/images/pedal-medics-logo.webp" alt="" />
          <span>PEDAL MEDICS</span>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          {navLinks.map((l) => <NavLink key={l.to} to={l.to}>{l.label}</NavLink>)}
        </nav>
        <button type="button" className="menu-toggle" onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && <MobileMenu onClose={close} />}
    </header>
  )
}

export default Navbar
