import { useNavigate } from 'react-router-dom'
import { useBooking } from '../../hooks/useBooking.js'
import { formatCurrency } from '../../utils/formatCurrency.js'

function PriceEstimator() {
  const { selectedServices, total, clearSelection } = useBooking()
  const navigate = useNavigate()
  const empty = selectedServices.length === 0

  return (
    <aside className="estimator" aria-label="Price estimate">
      <h2>Your estimate</h2>
      {empty ? (
        <p>Select a service to see your estimate.</p>
      ) : (
        <ul>
          {selectedServices.map((s) => (
            <li key={s.id}><span>{s.name}</span><span>{formatCurrency(s.price)}</span></li>
          ))}
        </ul>
      )}
      <p className="total" aria-live="polite"><span>Total</span><strong>{formatCurrency(total)}</strong></p>
      <button type="button" className="btn btn-primary" disabled={empty} onClick={() => navigate('/contact')}>
        Book selected services
      </button>
      <button type="button" className="btn btn-outline" disabled={empty} onClick={clearSelection}>
        Clear selection
      </button>
    </aside>
  )
}

export default PriceEstimator
