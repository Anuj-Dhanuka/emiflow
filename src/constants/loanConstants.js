export const DEFAULT_LOAN = {
  amount: '500000',
  rate: '10',
  tenure: '5',
  unit: 'years',
}

export const LOAN_LIMITS = {
  amount: { min: 10000, max: 10000000, step: 1 },
  rate: { min: 0, max: 30, step: 'any' },
  months: { min: 1, max: 360, step: 1 },
}
