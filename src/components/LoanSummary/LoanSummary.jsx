import { ArrowUpRight, CalendarDays, CircleCheck, CircleAlert } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { formatCurrency } from '../../utils/formatCurrency'
import styles from './LoanSummary.module.css'

const LoanChart = lazy(() => import('../LoanChart/LoanChart'))

export default function LoanSummary({ result, theme }) {
  return (
    <section className={styles.card} aria-labelledby="summary-heading">
      <div className={styles.hero}>
        <div className={styles.eyebrow}><h2 id="summary-heading">Your monthly EMI</h2><span><span /> LIVE ESTIMATE</span></div>
        <div className={styles.emi} aria-live="polite" aria-atomic="true">
          <strong>{result ? formatCurrency(result.monthlyEMI) : '—'}</strong><span>/ month</span>
          <span className="sr-only">{result ? `for ${result.months} months` : 'Enter valid loan details to calculate your EMI.'}</span>
        </div>
        <div className={styles.heroBottom}><CalendarDays size={14} aria-hidden="true" /><span>{result ? `${result.months} monthly payments` : 'Complete your loan details'}</span><ArrowUpRight size={17} aria-hidden="true" /></div>
      </div>
      <div className={styles.body}>
        <h3>Where your money goes</h3>
        {result ? <>
          <Suspense fallback={<p className={styles.chartLoading}>Loading repayment breakdown…</p>}>
            <LoanChart result={result} theme={theme} />
          </Suspense>
          <div className={styles.total}><span>Total repayment<small>Principal + total interest</small></span><strong>{formatCurrency(result.totalRepayment)}</strong></div>
          <p className={styles.insight}><CircleCheck size={15} aria-hidden="true" /><span>{result.totalInterest === 0 ? 'Interest-free. Every rupee repays your principal.' : <>For every ₹100 borrowed, you pay ₹{(result.totalInterest / result.principal * 100).toFixed(2)} in interest.</>}</span></p>
        </> : <div className={styles.empty}><CircleAlert size={30} aria-hidden="true" /><h3>Let’s get the details right</h3><p>Check the highlighted fields to see your monthly EMI and repayment breakdown.</p></div>}
      </div>
    </section>
  )
}
