import { Calculator, CircleHelp, SlidersHorizontal } from 'lucide-react'
import Header from './components/Header/Header'
import CalculatorForm from './components/CalculatorForm/CalculatorForm'
import LoanSummary from './components/LoanSummary/LoanSummary'
import Footer from './components/Footer/Footer'
import { useEMICalculator } from './hooks/useEMICalculator'
import { useTheme } from './hooks/useTheme'
import styles from './App.module.css'

const emiGuides = [
  {
    title: 'What is an EMI?',
    icon: CircleHelp,
    description: 'An EMI is a fixed monthly payment toward your loan. Each instalment covers interest and part of the principal.',
  },
  {
    title: 'How is EMI calculated?',
    icon: Calculator,
    description: 'Your loan amount, monthly interest rate, and number of payments determine the EMI. Early payments cover more interest; later ones repay more principal.',
  },
  {
    title: 'Rate & tenure impact',
    icon: SlidersHorizontal,
    description: 'A lower rate reduces your EMI and total interest. A longer tenure lowers the monthly payment, but increases the interest paid over time.',
  },
]

export default function App() {
  const calculator = useEMICalculator()
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <a className={styles.skipLink} href="#calculator">Skip to calculator</a>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main className={styles.main}>
        <h1 className="sr-only">Loan EMI calculator</h1>
        <div className={styles.sectionLabel}><span><Calculator size={16} aria-hidden="true" /> LOAN EMI CALCULATOR</span></div>
        <div className={styles.calculator} id="calculator">
          <CalculatorForm calculator={calculator} />
          <div className={styles.resultArea}>
            <LoanSummary result={calculator.result} theme={theme} />
          </div>
        </div>
      </main>
      <div className={styles.infoBackdrop}>
        <section className={styles.education} id="how-it-works" aria-labelledby="explanation-heading">
          <h2 id="explanation-heading">Understanding your EMI</h2>
          <div className={styles.infoGrid}>
            {emiGuides.map(({ title, icon: Icon, description }) => (
              <article className={styles.infoCard} key={title}>
                <div className={styles.infoCardHeading}>
                  <span className={styles.infoIcon}><Icon size={18} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                </div>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
