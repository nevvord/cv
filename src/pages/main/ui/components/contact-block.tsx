import { useTranslation } from 'react-i18next'

import { useContactLinks } from '../../api'
import styles from '../main-page.module.css'

export function ContactBlock() {
  const { t } = useTranslation('pages')
  const links = useContactLinks()

  return (
    <section id="contact" className={`${styles.section} ${styles.contact} screen-only`}>
      <h2 className={styles.prompt}>$ contact --all</h2>

      <div className={styles.buttons}>
        {links.map((link, index) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noreferrer"
            className={`${styles.button} ${index === 0 ? styles.buttonPrimary : ''}`}
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className={`${styles.dim} ${styles.small}`}>
        English B2 · Ukrainian, Russian native · European hours
      </div>

      <div className={`${styles.dim} ${styles.small}`}># {t('ty.title')}</div>
    </section>
  )
}
