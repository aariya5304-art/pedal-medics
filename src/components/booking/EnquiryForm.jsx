import { useRef, useState } from 'react'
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
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const submittingRef = useRef(false)

  const validateField = (name, values = data, services = selectedIds) => {
    const found = validateEnquiry({ ...values, services })
    setErrors((current) => ({ ...current, [name]: found[name] }))
  }

  const change = (e) => {
    const { name, value } = e.target
    const next = { ...data, [name]: value }
    setData(next)
    if (touched[name]) validateField(name, next)
  }

  const blur = (e) => {
    const { name } = e.target
    setTouched((current) => ({ ...current, [name]: true }))
    validateField(name)
  }

  const submit = async (e) => {
    e.preventDefault()
    if (submittingRef.current) return
    const found = validateEnquiry({ ...data, services: selectedIds })
    setErrors(found)
    setTouched({ name: true, email: true, phone: true, bicycleType: true, services: true, date: true, message: true })
    const first = Object.keys(found)[0]
    if (first) {
      setSubmitted(true)
      document.getElementById(first === 'services' ? 'services' : first)?.focus()
      return
    }
    setSubmitted(false)
    submittingRef.current = true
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
      submittingRef.current = false
      setSending(false)
    }
  }

  if (result) return <FormSuccess {...result} onReset={() => { setSubmitted(false); setResult(null) }} />

  const field = (id) => ({ id, value: data[id], onChange: change, onBlur: blur, error: errors[id] })

  return (
    <form className="enquiry-form" onSubmit={submit} noValidate>
      {submitted && Object.values(errors).some(Boolean) && (
        <p className="form-alert" role="alert">Please correct the highlighted fields.</p>
      )}
      <fieldset disabled={sending}>
        <FormField {...field('name')} label="Full name" placeholder="e.g. Aariya M" autoComplete="name" />
        <FormField {...field('email')} label="Email" placeholder="e.g. aariya@gmail.com" type="email" autoComplete="email" />
        <FormField {...field('phone')} label="Phone" placeholder="e.g. 9876543210" type="tel" autoComplete="tel" />
        <FormField {...field('bicycleType')} label="Bicycle type" as="select" placeholder="Select your bicycle type">
          <option value="">Select your bicycle type</option>
          {types.map((t) => <option key={t}>{t}</option>)}
        </FormField>
        <div className="service-choices" id="services" tabIndex={-1} role="group"
          aria-labelledby="services-label" aria-describedby={errors.services ? 'services-error' : undefined}>
          <p id="services-label">Selected services</p>
          {services.map((s) => (
            <label key={s.id}>
              <input type="checkbox" checked={selectedIds.includes(s.id)} onChange={() => {
                const wasSelected = selectedIds.includes(s.id)
                toggleService(s.id)
                const remainingCount = wasSelected ? selectedIds.length - 1 : selectedIds.length + 1
                setTouched((current) => ({ ...current, services: true }))
                setErrors((current) => ({
                  ...current,
                  services: remainingCount === 0 ? 'Please select at least one repair service.' : undefined
                }))
              }} />
              <span>{s.name}</span><span>{formatCurrency(s.price)}</span>
            </label>
          ))}
          <p className="total" aria-live="polite">Estimated total <strong>{formatCurrency(total)}</strong></p>
          <p className="error" id="services-error" aria-live="polite">{touched.services ? errors.services ?? '' : ''}</p>
        </div>
        <FormField {...field('date')} label="Preferred date" placeholder="Choose your preferred repair date" type="date" min={getTodayISO()} />
        <FormField {...field('message')} label="Problem description" as="textarea" placeholder="Describe the issue with your bicycle, e.g. rear tyre puncture or brake problem..." rows={4} maxLength={500} />
        <button type="submit" className="btn btn-primary" disabled={sending}>{sending ? 'Processing demo…' : 'Submit enquiry'}</button>
      </fieldset>
      {failed && <p className="error" role="alert">The demo submission did not complete. Please try again.</p>}
    </form>
  )
}

export default EnquiryForm
