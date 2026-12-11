import { Link } from 'react-router-dom'
import { Wrench } from 'lucide-react'
import SafeImage from '../common/SafeImage.jsx'

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <h1>Your bicycle, back on the road</h1>
          <p>Punctures, brakes, gears and full servicing. Pick what you need and see the estimate instantly.</p>
          <div className="actions">
            <Link className="btn btn-primary" to="/contact">Book a repair</Link>
            <Link className="btn btn-light" to="/services">See services and prices</Link>
          </div>
          <p className="hero-trust">Reliable bicycle care at transparent prices.</p>
        </div>
        <SafeImage className="hero-media" icon={Wrench} src="/images/hero-bicycle.jpg" alt="Bicycle in a repair workshop" />
      </div>
    </section>
  )
}

export default Hero
