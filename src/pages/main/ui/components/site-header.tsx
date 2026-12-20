import { useThemeMode } from '@shared/theme'
import styles from '../main-page.module.css'

const navItems = [
  { label: './ai', href: '#ai' },
  { label: './experience', href: '#experience' },
  { label: './contact', href: '#contact' },
]

export function SiteHeader() {
  const { mode, toggle } = useThemeMode()
  const nextMode = mode === 'dark' ? 'light' : 'dark'

  return (
    <header className={`${styles.header} screen-only`}>
      <div className={styles.windowTitle}>
        <span className={styles.dot} style={{ background: '#ef4444' }} aria-hidden="true" />
        <span className={styles.dot} style={{ background: '#eab308' }} aria-hidden="true" />
        <span className={styles.dot} style={{ background: '#22c55e' }} aria-hidden="true" />
        <span className={`${styles.dim} ${styles.small}`} style={{ marginLeft: 8 }}>vitalii@cv: ~</span>
      </div>

      <nav className={styles.nav} aria-label="Sections">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}

        <button
          type="button"
          className={styles.themeButton}
          onClick={toggle}
          aria-label={`Switch to ${nextMode} theme`}
        >
          [ theme: {mode} ]
        </button>
      </nav>
    </header>
  )
}
