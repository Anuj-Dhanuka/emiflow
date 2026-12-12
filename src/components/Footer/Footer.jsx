import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}><strong>EMIFlow</strong><span>· Plan smarter. Borrow better.</span></div>
        <p>Estimates are for planning only. Actual loan terms and payments may vary by lender and may exclude fees, insurance, and other charges.</p>
      </div>
    </footer>
  )
}
