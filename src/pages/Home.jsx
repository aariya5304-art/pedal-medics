import { Link } from 'react-router-dom'
import Hero from '../components/home/Hero.jsx'
import AboutSection from '../components/home/AboutSection.jsx'
import WhyChooseUs from '../components/home/WhyChooseUs.jsx'
import ServiceList from '../components/services/ServiceList.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import services from '../data/services.js'

function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <WhyChooseUs />
      <section className="container section">
        <SectionTitle title="Popular services" />
        <ServiceList services={services.slice(0, 3)} />
        <Link className="btn btn-outline" to="/services">View all services</Link>
      </section>
      <section className="cta">
        <h2>Ready to ride again?</h2>
        <Link className="btn btn-primary" to="/contact">Book a repair</Link>
      </section>
    </>
  )
}

export default Home
