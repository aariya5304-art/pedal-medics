// Enquiry validation. Pure functions: no React, no DOM.
export const isRequired = (value) => String(value ?? '').trim().length > 0

export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email ?? '').trim())

export function isValidName(name) {
  const trimmed = String(name ?? '').trim()
  return trimmed.length >= 2 && trimmed.length <= 100 && !/\d/.test(trimmed)
}

// Indian mobile numbers: 10 digits, optionally prefixed with +91.
export function isValidPhone(phone) {
  const raw = String(phone ?? '').trim()
  if (/^\+91[6-9]\d{9}$/.test(raw)) return true
  return /^[6-9]\d{9}$/.test(raw)
}

const pad = (number) => String(number).padStart(2, '0')

// Today as YYYY-MM-DD in local time (for <input type="date" min>).
export function getTodayISO() {
  const now = new Date()
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

// True for a real calendar date that is today or later.
export function isValidDate(date) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date ?? ''))
  if (!match) return false
  const [year, month, day] = match.slice(1).map(Number)
  const parsed = new Date(year, month - 1, day)
  const isReal = parsed.getMonth() === month - 1 && parsed.getDate() === day
  return isReal && String(date) >= getTodayISO()
}

// Returns field -> message. An empty object means the form is valid.
export function validateEnquiry(data) {
  const errors = {}
  if (!isValidName(data.name))
    errors.name = 'Please enter your full name.'
  if (!isValidEmail(data.email))
    errors.email = 'Please enter a valid email address.'
  if (!isValidPhone(data.phone))
    errors.phone = 'Please enter a valid 10-digit mobile number.'
  if (!isRequired(data.bicycleType)) errors.bicycleType = 'Please select your bicycle type.'
  if (!data.services?.length) errors.services = 'Please select at least one repair service.'
  if (!isValidDate(data.date)) errors.date = 'Please select today or a future date.'
  if (!isRequired(data.message) || String(data.message ?? '').trim().length > 500)
    errors.message = 'Please describe your bicycle problem.'
  return errors
}
