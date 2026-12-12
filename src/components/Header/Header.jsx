import { ArrowUpRight, ChartNoAxesCombined, CircleHelp, Moon, Sun } from 'lucide-react'
import styles from './Header.module.css'

export default function Header({ theme, onToggleTheme }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#" aria-label="EMIFlow home">
          <span className={styles.mark}><ChartNoAxesCombined size={23} strokeWidth={2.3} aria-hidden="true" /></span>
          <span>EMI<span className={styles.flow}>Flow</span><span className={styles.dot}>.</span></span>
        </a>
        <div className={styles.actions}>
          <nav aria-label="Main navigation">
            <a className={styles.active} href="#calculator" aria-current="page">EMI calculator</a>
            <a href="#how-it-works" aria-label="How it works">
              <span className={styles.navText}>How it works <ArrowUpRight size={15} aria-hidden="true" /></span>
              <CircleHelp className={styles.navIcon} size={20} aria-hidden="true" />
            </a>
          </nav>
          <button className={styles.themeToggle} type="button" onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} aria-pressed={theme === 'dark'}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            <span className={styles.themeToggleIcon}>
              {theme === 'dark' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
