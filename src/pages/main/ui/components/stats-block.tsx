import styles from '../main-page.module.css'

const stats = [
  { value: '8 yrs', label: 'shipping products to production' },
  { value: '3', label: 'products from scratch in under a year' },
  { value: '3x', label: 'faster delivery with an AI-native workflow' },
  { value: '5–8', label: 'engineers in the team I lead' },
]

export function StatsBlock() {
  return (
    <section className={styles.section} aria-label="Highlights">
      <div className={`${styles.dim} screen-only`}>$ stats --highlight</div>

      <div className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.label} className={`${styles.panel} ${styles.stat}`}>
            <div className={styles.statValue}>{stat.value}</div>
            <div className={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
