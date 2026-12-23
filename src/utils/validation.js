import { FIELDS } from './options'

const ALIASES = { 'united states': 'USA', 'united states of america': 'USA', us: 'USA', 'u.s.a.': 'USA', 'united kingdom': 'UK', 'great britain': 'UK', england: 'UK', 'türkiye': 'Turkey', other: 'Other' }
const KNOWN = ['India', 'USA', 'Canada', 'Australia', 'UK', 'Germany', 'Mexico', 'Turkey', 'France']

export function normalizeCountry(value) {
  const text = String(value).trim()
  const key = text.toLowerCase()
  return ALIASES[key] ?? KNOWN.find((c) => c.toLowerCase() === key) ?? text
}

export function validateField(name, value) {
  const f = FIELDS[name]
  const text = String(value ?? '').trim()
  if (!text) return `${f.label} is required.`
  if (f.options && !f.options.includes(text)) return `Choose a valid ${f.label.toLowerCase()}.`
  if (f.type !== 'number') return ''
  const n = Number(text)
  if (!Number.isFinite(n)) return 'Enter a number.'
  if (f.integer && !Number.isInteger(n)) return 'Enter a whole number.'
  if (n < f.min) return `Must be at least ${f.min}.`
  if (f.max !== undefined && n > f.max) return `Must be at most ${f.max}.`
  return ''
}

export function validate(values, names = Object.keys(FIELDS)) {
  const errors = {}
  for (const name of names) {
    const message = validateField(name, values[name])
    if (message) errors[name] = message
  }
  return errors
}

// Exactly the 12 properties the API expects, with the right types.
export function toPayload(values) {
  return Object.fromEntries(Object.keys(FIELDS).map((name) => {
    if (FIELDS[name].type === 'number') return [name, Number(values[name])]
    if (name === 'country') return [name, normalizeCountry(values[name])]
    return [name, values[name]]
  }))
}
