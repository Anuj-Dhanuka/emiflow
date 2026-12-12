import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import { LOAN_LIMITS } from '../../constants/loanConstants'
import { parseNumericInput } from '../../utils/validation'
import { formatNumber } from '../../utils/formatCurrency'
import styles from './CalculatorForm.module.css'

function LoanField({ id, label, prefix, suffix, value, onChange, error, limits, sliderValue, onSliderChange, minLabel, maxLabel, sliderText, children, hint }) {
  const numericValue = sliderValue ?? parseNumericInput(value) ?? limits.min
  const boundedValue = Math.max(limits.min, Math.min(limits.max, numericValue))
  const progress = (boundedValue - limits.min) / (limits.max - limits.min) * 100
  return (
    <div className={styles.field}>
      <div className={styles.labelRow}>
        <label htmlFor={id}>{label}</label>
        {children}
      </div>
      <div className={`${styles.inputWrap} ${error ? styles.invalid : ''}`}>
        {prefix && <span className={styles.prefix} aria-hidden="true">{prefix}</span>}
        <input id={id} type="text" inputMode="decimal" autoComplete="off" spellCheck="false"
          value={value} onChange={event => onChange(event.target.value)}
          aria-invalid={Boolean(error)} aria-describedby={`${id}-hint${error ? ` ${id}-error` : ''}`} />
        {suffix && <span className={styles.suffix} aria-hidden="true">{suffix}</span>}
      </div>
      {error && <p id={`${id}-error`} className={styles.error}>{error}</p>}
      <input className={styles.range} type="range" min={limits.min} max={limits.max} step={limits.step}
        value={boundedValue} onChange={event => (onSliderChange || onChange)(event.target.value)}
        aria-label={`${label} slider`} aria-valuetext={error ? `${boundedValue}` : sliderText || `${boundedValue}${suffix ? ` ${suffix}` : ''}`}
        style={{ '--range-progress': `${progress}%` }} />
      <div className={styles.rangeLabels} aria-hidden="true"><span>{minLabel}</span><span>{maxLabel}</span></div>
      <p id={`${id}-hint`} className="sr-only">{hint}</p>
    </div>
  )
}

export default function CalculatorForm({ calculator }) {
  const { loan, errors, months, updateField, changeUnit, updateDuration, reset } = calculator
  return (
    <section className={styles.card} aria-labelledby="loan-details-heading">
      <div className={styles.heading}>
        <div><span className={styles.headingIcon}><SlidersHorizontal size={18} aria-hidden="true" /></span><h2 id="loan-details-heading">Your loan details</h2></div>
        <button className={styles.reset} type="button" onClick={reset}><RotateCcw size={14} aria-hidden="true" /> Reset</button>
      </div>
      <form onSubmit={event => event.preventDefault()} noValidate>
        <LoanField id="loan-amount" label="Loan amount" prefix="₹" suffix="INR" value={loan.amount}
          onChange={value => updateField('amount', value)} error={errors.amount} limits={LOAN_LIMITS.amount}
          minLabel="₹10,000" maxLabel="₹1 crore" sliderText={`${formatNumber(Number(loan.amount) || 0)} rupees`}
          hint="Amount in whole rupees, from 10,000 to 1 crore. Type a number without commas." />
        <LoanField id="interest-rate" label="Interest rate" suffix="% p.a." value={loan.rate}
          onChange={value => updateField('rate', value)} error={errors.rate} limits={LOAN_LIMITS.rate}
          minLabel="0%" maxLabel="30%" hint="Annual interest rate from 0 to 30 percent. Decimals are allowed." />
        <LoanField id="loan-tenure" label="Loan tenure" suffix={loan.unit} value={loan.tenure}
          onChange={value => updateField('tenure', value)} error={errors.tenure} limits={LOAN_LIMITS.months}
          sliderValue={months ?? 1} onSliderChange={updateDuration} sliderText={`${months || 1} months`}
          minLabel="1 month" maxLabel={loan.unit === 'years' ? '30 years' : '360 months'}
          hint={`Duration from 1 to 360 whole months, currently entered in ${loan.unit}. Correct any duration error before switching units.`}>
          <div className={styles.unitToggle} role="group" aria-label="Tenure unit">
            {['years', 'months'].map(unit => <button key={unit} type="button" aria-pressed={loan.unit === unit}
              disabled={Boolean(errors.tenure)} onClick={() => changeUnit(unit)}>{unit === 'years' ? 'Years' : 'Months'}</button>)}
          </div>
        </LoanField>
      </form>
    </section>
  )
}
