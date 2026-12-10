import { useState } from 'react'
import services from '../../data/services.js'
import { useBooking } from '../../hooks/useBooking.js'
import { getTodayISO, validateEnquiry } from '../../utils/validation.js'
import { mockSubmitEnquiry } from '../../utils/mockSubmit.js'
import { formatCurrency } from '../../utils/formatCurrency.js'
import FormField from './FormField.jsx'
import FormSuccess from './FormSuccess.jsx'

const blank = { name: '', email: '', phone: '', bicycleType: '', date: '', message: '' }
const types = ['City / commuter', 'Road', 'Mountain', 'Hybrid', 'Kids', 'Other']

function EnquiryForm() {
  const { selectedIds, toggleService, clearSelection, total } = useBooking()
  const [data, setData] = useState(blank)
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState(null)
  const [failed, setFailed] = useState(false)

  const change = (e) => {
    const { name, value } = e.target
    setData((d) => ({ ...d, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const found = validateEnquiry({ ...data, services: selectedIds })
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(first)?.focus()
      return
    }
    setSending(true)
    setFailed(false)
    try {
      const { reference } = await mockSubmitEnquiry()
      setResult({ reference, name: data.name.trim(), date: data.date, total })
      clearSelection()
      setData(blank)
    } catch {
      setFailed(true)
    } finally {
      setSending(false)
    }
  }

  if (result) return <FormSuccess {...result} onReset={() => setResult(null)} />

  const field = (id) => ({ id, value: data[id], onChange: change, error: errors[id] })

  return (
    <form className="enquiry-form" onSubmit={submit} noValidate>
      {Object.values(errors).some(Boolean) && (
        <p className="form-alert" role="alert">Please correct the highlighted fields.</p>
      )}
      <fieldset disabled={sending}>
        <FormField {...field('name')} label="Full name" autoComplete="name" />
        <FormField {...field('email')} label="Email" type="email" autoComplete="email" />
        <FormField {...field('phone')} label="Phone" type="tel" autoComplete="tel" />
        <FormField {...field('bicycleType')} label="Bicycle type" as="select">
          <option value="">Choose one</option>
          {types.map((t) => <option key={t}>{t}</option>)}
        </FormField>
        <div className="service-choices" id="services" tabIndex={-1} role="group"
          aria-labelledby="services-label" aria-describedby={errors.services ? 'services-error' : undefined}>
          <p id="services-label">Selected services</p>
          {services.map((s) => (
            <label key={s.id}>
              <input type="checkbox" checked={selectedIds.includes(s.id)} onChange={() => toggleService(s.id)} />
              <span>{s.name}</span><span>{formatCurrency(s.price)}</span>
            </label>
          ))}
          <p className="total" aria-live="polite">Estimated total <strong>{formatCurrency(total)}</strong></p>
          {errors.services && selectedIds.length === 0 && <p className="error" id="services-error">{errors.services}</p>}
        </div>
        <FormField {...field('date')} label="Preferred date" type="date" min={getTodayISO()} />
        <FormField {...field('message')} label="Additional message (optional)" as="textarea" rows={4} maxLength={500} />
        <button type="submit" className="btn btn-primary">{sending ? 'Sending enquiry…' : 'Send enquiry'}</button>
      </fieldset>
      {failed && <p className="error" role="alert">The enquiry was not sent. Please try again.</p>}
    </form>
  )
}

export default EnquiryForm
