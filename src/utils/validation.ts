import { z } from 'zod'

/**
 * Returns local calendar date in YYYY-MM-DD format to avoid UTC offset issues.
 */
export function getLocalTodayDateString(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const nameSchema = z
  .string()
  .trim()
  .min(2, 'Please enter your full name (at least 2 characters).')
  .max(80, 'Name must be 80 characters or fewer.')

export const phoneSchema = z
  .string()
  .trim()
  .refine((val) => {
    const cleaned = val.replace(/[\s()-]/g, '')
    if (!/^\+?\d{10,15}$/.test(cleaned)) {
      return false
    }
    const digitsOnly = cleaned.replace(/^\+/, '')
    return !/^(\d)\1{9,}$/.test(digitsOnly)
  }, 'Please enter a valid 10 to 15 digit phone number.')

export function createFutureOrTodayDateSchema(label: string) {
  return z
    .string()
    .trim()
    .min(1, `Please select a ${label}.`)
    .refine(
      (val) => /^\d{4}-\d{2}-\d{2}$/.test(val) && val >= getLocalTodayDateString(),
      `${label.charAt(0).toUpperCase() + label.slice(1)} cannot be in the past.`,
    )
}

export function createCountSchema(label: string, max = 50) {
  return z
    .string()
    .trim()
    .min(1, `Please enter the ${label}.`)
    .refine((val) => {
      const n = Number(val)
      return Number.isInteger(n) && n >= 1 && n <= max
    }, `Enter a whole number between 1 and ${max}.`)
}
