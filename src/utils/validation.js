// Enquiry validation. Pure functions: no React, no DOM.
export const isRequired = (value) => String(value ?? '').trim().length > 0

export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email ?? '').trim())

// Indian mobile numbers (optionally with 0 / 91 / +91) or international numbers with +.
export function isValidPhone(phone) {
  const raw = String(phone ?? '').trim()
  if (!/^\+?[\d\s\-()]+$/.test(raw)) return false
  const digits = raw.replace(/\D/g, '')
  if (raw.startsWith('+') && !digits.startsWith('91')) {
    return digits.length >= 10 && digits.length <= 15
  }
  if (raw.startsWith('+')) return /^91[6-9]\d{9}$/.test(digits)
  return /^(0|91)?[6-9]\d{9}$/.test(digits)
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
  if (!isRequired(data.name) || data.name.trim().length < 2)
    errors.name = 'Please enter your full name (at least 2 characters).'
  if (!isValidEmail(data.email))
    errors.email = 'Please enter a valid email address, for example name@example.com.'
  if (!isValidPhone(data.phone))
    errors.phone = 'Please enter a valid phone number, for example 98765 43210.'
  if (!isRequired(data.bicycleType)) errors.bicycleType = 'Please select your bicycle type.'
  if (!data.services?.length) errors.services = 'Please select at least one repair service.'
  if (!isValidDate(data.date)) errors.date = 'Please choose a date that is today or later.'
  return errors
}
