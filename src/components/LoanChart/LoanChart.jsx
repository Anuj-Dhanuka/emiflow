import { useState } from 'react'
import { PieChart, Pie, ResponsiveContainer } from 'recharts'
import { formatCurrency } from '../../utils/formatCurrency'
import styles from './LoanChart.module.css'

export default function LoanChart({ result, theme }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const data = [
    { name: 'Principal amount', value: result.principal, fill: theme === 'dark' ? '#75a7f0' : 'rgb(36, 87, 163)' },
    { name: 'Total interest', value: result.totalInterest, fill: theme === 'dark' ? '#28ba70' : '#16a34a' },
  ]
  const principalPercent = result.principal / result.totalRepayment * 100
  return (
    <div className={styles.breakdown}>
      <div className={styles.chart} aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <PieChart accessibilityLayer={false}>
            <Pie data={data} dataKey="value" innerRadius="72%" outerRadius="94%" startAngle={90} endAngle={-270}
              paddingAngle={result.totalInterest > 0 ? 3 : 0} cornerRadius={4} stroke="none" isAnimationActive={false}
              onMouseEnter={(_, index) => setActiveIndex(index)} onMouseLeave={() => setActiveIndex(null)} />
          </PieChart>
        </ResponsiveContainer>
        <div className={styles.center}><span>{activeIndex === 1 ? 'Interest' : 'Principal'}</span><strong>{(activeIndex === 1 ? 100 - principalPercent : principalPercent).toFixed(1)}<small>%</small></strong></div>
      </div>
      <dl className={styles.legend}>
        {data.map((item, index) => <div key={item.name}>
          <dt><button type="button" className={styles.legendButton} onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)} onFocus={() => setActiveIndex(index)}
            onBlur={() => setActiveIndex(null)} onClick={() => setActiveIndex(index)}
            aria-label={`${item.name}: ${formatCurrency(item.value)}, ${(item.value / result.totalRepayment * 100).toFixed(1)} percent of total`}>
            <span className={index === 0 ? styles.principalDot : styles.interestDot} />{item.name}
          </button></dt>
          <dd>{formatCurrency(item.value)}</dd>
          <dd className={styles.percentage}>{(item.value / result.totalRepayment * 100).toFixed(1)}% of total</dd>
        </div>)}
      </dl>
    </div>
  )
}
