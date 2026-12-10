import ServiceList from '../components/services/ServiceList.jsx'
import PriceEstimator from '../components/services/PriceEstimator.jsx'
import { useBooking } from '../hooks/useBooking.js'
import services from '../data/services.js'

function Services() {
  const { selectedIds, toggleService } = useBooking()
  return (
    <section className="container section">
      <h1>Our services</h1>
      <p>Select one or more services. Your estimate updates as you choose.</p>
      <h2 className="sr-only">Available services</h2>
      <div className="services-layout">
        <ServiceList services={services} selectedIds={selectedIds} onToggle={toggleService} />
        <PriceEstimator />
      </div>
    </section>
  )
}

export default Services
