import { Check } from 'lucide-react'
import SafeImage from '../common/SafeImage.jsx'
import { getServiceIcon } from '../../data/serviceIcons.js'
import { formatCurrency } from '../../utils/formatCurrency.js'

// Without onToggle the card is a read-only preview.
function ServiceCard({ service, selected, onToggle }) {
  return (
    <li className={`service-card${selected ? ' is-selected' : ''}`}>
      <SafeImage src={service.image} alt={service.name} icon={getServiceIcon(service.id)} />
      <div className="service-body">
        <h3>{service.name}</h3>
        <p>{service.description}</p>
        <strong className="price">{formatCurrency(service.price)}</strong>
        {onToggle && (
          <button type="button" className={`btn ${selected ? 'btn-primary' : 'btn-outline'}`}
            aria-pressed={selected} onClick={() => onToggle(service.id)}>
            {selected && <Check size={18} />} {selected ? 'Selected' : 'Select'}
            <span className="sr-only"> {service.name}</span>
          </button>
        )}
      </div>
    </li>
  )
}

export default ServiceCard
