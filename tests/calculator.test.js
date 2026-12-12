import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateEMI } from '../src/utils/calculateEMI.js'
import { validateLoan, parseNumericInput } from '../src/utils/validation.js'
import { formatCurrency } from '../src/utils/formatCurrency.js'
import { DEFAULT_LOAN } from '../src/constants/loanConstants.js'

test('reference loan matches the expected EMI without premature rounding', () => {
  const result = calculateEMI(500000, 10, 60)
  assert.equal(result.monthlyEMI.toFixed(2), '10623.52')
  assert.equal(result.totalRepayment, result.monthlyEMI * 60)
  assert.equal(result.totalInterest, result.totalRepayment - 500000)
  assert.equal(formatCurrency(result.monthlyEMI), '₹10,623.52')
})

test('zero interest divides the principal across the full term', () => {
  const result = calculateEMI(500000, 0, 60)
  assert.equal(result.monthlyEMI, 500000 / 60)
  assert.equal(result.totalInterest, 0)
  assert.equal(result.totalRepayment, 500000)
})

test('decimal rates agree with an independent month-by-month repayment simulation', () => {
  const result = calculateEMI(1234567, 8.75, 173)
  let balance = result.principal
  for (let month = 0; month < 173; month += 1) {
    balance = balance * (1 + 8.75 / 1200) - result.monthlyEMI
  }
  assert.ok(Math.abs(balance) < 0.000001)
})

test('tiny positive rates remain finite and approach the zero-interest EMI', () => {
  const result = calculateEMI(500000, 1e-12, 60)
  assert.ok(Number.isFinite(result.monthlyEMI))
  assert.ok(Math.abs(result.monthlyEMI - 500000 / 60) < 1e-7)
})

test('maximum supported loan, rate, and tenure produce finite results', () => {
  const validation = validateLoan({ amount: '10000000', rate: '30', tenure: '360', unit: 'months' })
  assert.equal(validation.isValid, true)
  const result = calculateEMI(10000000, 30, 360)
  assert.ok(Object.values(result).every(Number.isFinite))
  assert.ok(result.totalRepayment > result.principal)
})

test('invalid calculation arguments are rejected instead of leaking NaN or Infinity', () => {
  for (const args of [[0, 10, 60], [-1, 10, 60], [500000, -1, 60], [500000, 10, 0],
    [500000, 10, 1.5], [NaN, 10, 60], [500000, Infinity, 60], [500000, 10, Infinity]]) {
    assert.equal(calculateEMI(...args), null)
  }
})

test('empty, negative, malformed, fractional and out-of-range inputs have field errors', () => {
  const invalidValues = {
    amount: ['', ' ', '-500', '0', '9999', '10000001', '10000.5', 'abc', '5,00,000', 'Infinity', '1e6'],
    rate: ['', '-0.1', '30.01', 'abc', 'NaN', 'Infinity', '10%'],
    tenure: ['', '-1', '0', '31', '1.01', 'abc', 'Infinity'],
  }
  for (const [field, values] of Object.entries(invalidValues)) {
    for (const value of values) {
      const validation = validateLoan({ ...DEFAULT_LOAN, [field]: value })
      assert.equal(validation.isValid, false, `${field}: ${value}`)
      assert.ok(validation.errors[field], `${field}: ${value}`)
    }
  }
})

test('valid defaults, zero interest, and fractional years are accepted', () => {
  assert.equal(validateLoan(DEFAULT_LOAN).isValid, true)
  assert.equal(validateLoan({ ...DEFAULT_LOAN, rate: '0' }).isValid, true)
  assert.equal(validateLoan({ ...DEFAULT_LOAN, tenure: '1.5' }).values.months, 18)
  assert.equal(parseNumericInput('8.75'), 8.75)
  assert.equal(parseNumericInput('.5'), 0.5)
})

test('every supported whole-month duration survives years/months conversion', () => {
  for (let months = 1; months <= 360; months += 1) {
    const inYears = validateLoan({ ...DEFAULT_LOAN, tenure: String(months / 12) })
    assert.equal(inYears.isValid, true, `${months} months`)
    assert.equal(inYears.values.months, months)
    const inMonths = validateLoan({ ...DEFAULT_LOAN, tenure: String(inYears.values.months), unit: 'months' })
    assert.equal(inMonths.values.months, months)
  }
})

test('Indian currency grouping and non-finite fallback are safe', () => {
  assert.equal(formatCurrency(10000000), '₹1,00,00,000.00')
  assert.equal(formatCurrency(NaN), '—')
  assert.equal(formatCurrency(Infinity), '—')
})
