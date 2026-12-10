import { useEffect, useRef } from 'react'
import { CircleCheck } from 'lucide-react'
import { formatCurrency } from '../../utils/formatCurrency.js'

function FormSuccess({ reference, name, date, total, onReset }) {
  const heading = useRef(null)
  useEffect(() => heading.current?.focus(), [])

  return (
    <div className="success" role="status">
      <CircleCheck size={48} aria-hidden="true" />
      <h2 ref={heading} tabIndex={-1}>Demo complete, {name}</h2>
      <p><strong>This is a demonstration. No real enquiry was sent to the workshop, and no booking was made.</strong></p>
      <p>Demo reference: {reference}</p>
      <p>Preferred date: {date}. Estimated total: {formatCurrency(total)}.</p>
      <button type="button" className="btn btn-outline" onClick={onReset}>Try another demo enquiry</button>
    </div>
  )
}

export default FormSuccess
