import { useState } from 'react'
import { DEFAULT_LOAN } from '../constants/loanConstants'
import { calculateEMI } from '../utils/calculateEMI'
import { validateLoan } from '../utils/validation'

export function useEMICalculator() {
  const [loan, setLoan] = useState({ ...DEFAULT_LOAN })
  const { errors, values, isValid } = validateLoan(loan)
  const result = isValid ? calculateEMI(values.principal, values.annualRate, values.months) : null

  function updateField(field, value) {
    setLoan(previous => ({ ...previous, [field]: value }))
  }

  function changeUnit(unit) {
    if (unit === loan.unit || errors.tenure) return
    setLoan(previous => ({ ...previous, unit, tenure: String(unit === 'years' ? values.months / 12 : values.months) }))
  }

  function updateDuration(months) {
    updateField('tenure', String(loan.unit === 'years' ? Number(months) / 12 : months))
  }

  return { loan, errors, result, months: values.months, updateField, changeUnit, updateDuration,
    reset: () => setLoan({ ...DEFAULT_LOAN }) }
}
