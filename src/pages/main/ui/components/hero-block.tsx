import { displayHref, useContactLinks } from '../../api'
import styles from '../main-page.module.css'

export function HeroBlock() {
  const links = useContactLinks()

  return (
    <section className={styles.section} style={{ gap: 12 }}>
      <div className={`${styles.dim} screen-only`}>$ whoami</div>

      <h1 className={styles.name}>
        Vitalii Lazutchenko<span className={`${styles.cursor} screen-only`} aria-hidden="true">_</span>
      </h1>

      <p className={styles.role}>Senior Full-Stack Engineer / Team Lead</p>
      <p className={styles.meta}>Bulgaria (EET, UTC+2) · Remote · fintech · crypto · B2B SaaS</p>

      <p className={`${styles.contactLine} print-only`}>
        {links.map((link, index) => (
          <span key={link.label}>
            {index > 0 && ' · '}
            <a href={link.href}>{displayHref(link.href)}</a>
          </span>
        ))}
      </p>

      <div className={`${styles.dim} screen-only`} style={{ marginTop: 16 }}>$ cat summary.md</div>

      <p className={styles.summary}>
        Senior Full-Stack Engineer and Team Lead with 8 years of experience taking products from zero to production across fintech, crypto banking and B2B SaaS. Lead full-stack teams and own architecture end-to-end on React/Next.js, Node.js/NestJS, PostgreSQL and AWS. Deep hands-on expertise in AI-native development: AI-ready codebase architecture, custom subagents, review skills and workflows, MCP servers, AI-driven CI/CD and self-hosted local LLMs — an approach that helped my current team ship 3 products from scratch in under a year and deliver 3x faster. Focused on outcomes over endless development cycles.
      </p>
    </section>
  )
}
