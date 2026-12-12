export function calculateEMI(principal, annualRate, months) {
  if (![principal, annualRate, months].every(Number.isFinite)
    || principal <= 0 || annualRate < 0 || months < 1 || !Number.isInteger(months)) {
    return null
  }

  const monthlyRate = annualRate / 1200
  // log1p / expm1 retain precision even for very small nonzero interest rates.
  const monthlyEMI = monthlyRate === 0
    ? principal / months
    : principal * monthlyRate / -Math.expm1(-months * Math.log1p(monthlyRate))
  const totalRepayment = monthlyRate === 0 ? principal : monthlyEMI * months
  const totalInterest = Math.max(0, totalRepayment - principal)

  if (![monthlyEMI, totalRepayment, totalInterest].every(Number.isFinite)) return null
  return { monthlyEMI, principal, totalInterest, totalRepayment, months }
}
