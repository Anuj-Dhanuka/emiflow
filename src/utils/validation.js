import { LOAN_LIMITS } from '../constants/loanConstants.js'

export function parseNumericInput(value) {
  const text = String(value).trim()
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(text)) return null
  const number = Number(text)
  return Number.isFinite(number) ? number : null
}

export function validateLoan({ amount, rate, tenure, unit }) {
  const principal = parseNumericInput(amount)
  const annualRate = parseNumericInput(rate)
  const duration = parseNumericInput(tenure)
  const rawMonths = duration === null ? null : duration * (unit === 'years' ? 12 : 1)
  // Unit conversion can introduce tiny floating-point errors (e.g. 1 / 12 years).
  const months = rawMonths === null ? null : Math.round(rawMonths)
  const errors = {}

  if (String(amount).trim() === '') errors.amount = 'Enter the amount you want to borrow.'
  else if (principal === null) errors.amount = 'Enter a valid number without commas or symbols.'
  else if (principal < LOAN_LIMITS.amount.min || principal > LOAN_LIMITS.amount.max) {
    errors.amount = 'Enter an amount between ₹10,000 and ₹1,00,00,000.'
  } else if (!Number.isInteger(principal)) errors.amount = 'Enter the loan amount in whole rupees.'

  if (String(rate).trim() === '') errors.rate = 'Enter an annual interest rate. Use 0 for an interest-free loan.'
  else if (annualRate === null) errors.rate = 'Enter a valid interest rate, such as 8.5.'
  else if (annualRate < LOAN_LIMITS.rate.min || annualRate > LOAN_LIMITS.rate.max) {
    errors.rate = 'Enter a rate between 0% and 30%.'
  }

  if (String(tenure).trim() === '') errors.tenure = 'Enter how long you need to repay the loan.'
  else if (duration === null) errors.tenure = 'Enter a valid loan duration.'
  else if (rawMonths < 1 - 1e-8 || rawMonths > LOAN_LIMITS.months.max + 1e-8) {
    errors.tenure = 'Choose a duration from 1 month to 30 years.'
  } else if (Math.abs(rawMonths - months) > 1e-8) {
    errors.tenure = 'Use a duration in whole months. For example, 1.5 years is 18 months.'
  }

  return { errors, values: { principal, annualRate, months }, isValid: Object.keys(errors).length === 0 }
}
