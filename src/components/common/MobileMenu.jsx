import { NavLink } from 'react-router-dom'
import { navLinks } from '../../data/navLinks.js'

function MobileMenu({ onClose }) {
  return (
    <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation">
      {navLinks.map((l) => <NavLink key={l.to} to={l.to} onClick={onClose}>{l.label}</NavLink>)}
    </nav>
  )
}

export default MobileMenu
