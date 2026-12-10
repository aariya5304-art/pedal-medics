import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { navLinks } from '../../data/navLinks.js'
import { contactInfo as c } from '../../data/contactInfo.js'

const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h2>PEDAL MEDICS</h2>
          <p>Bicycle repair and maintenance, with prices you can see before you visit.</p>
        </div>
        <nav aria-label="Footer navigation">
          <h3>Pages</h3>
          {navLinks.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
        </nav>
        <address>
          <h3>Contact (demo)</h3>
          <p><Phone size={16} /> {c.phone}</p>
          <p><Mail size={16} /> {c.email}</p>
          <p><MapPin size={16} /> {c.address}</p>
          <p><Clock size={16} /> {c.hours}</p>
          <small>{c.note}</small>
        </address>
      </div>
      <p className="copyright">© {year} PEDAL MEDICS</p>
    </footer>
  )
}

export default Footer
