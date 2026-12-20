import { useTranslation } from 'react-i18next'

import styles from '../main-page.module.css'
import { SectionTitle } from './section-title'

const stack = [
  { area: 'ai', label: 'AI', items: 'Claude Code, Claude API, Cursor, Copilot, subagents & skills, MCP servers, LLM integration, local LLMs (Ollama, vLLM, LM Studio), AI code review in CI/CD' },
  { area: 'frontend', label: 'Frontend', items: 'React, Next.js, TypeScript, Vue.js, MUI, TanStack Query, Zustand, Tailwind' },
  { area: 'backend', label: 'Backend', items: 'Node.js, NestJS, PostgreSQL, Prisma ORM, MongoDB, REST API, WebSockets, Keycloak' },
  { area: 'aws', label: 'AWS & IaC', items: 'Lambda, SQS, EventBridge, VPC, RDS, RDS Proxy, S3, SST' },
  { area: 'devops', label: 'DevOps', items: 'GitHub Actions, Bitbucket Pipelines, Docker, Sentry, CloudWatch' },
  { area: 'testing', label: 'Testing', items: 'Vitest, Jest, Playwright' },
  { area: 'lead', label: 'Leadership', items: 'Team Leadership, System Architecture, Hiring & Mentoring' },
  { area: 'lang', label: 'Languages', items: 'English (B2), Russian (native), Ukrainian (native)' },
]

export function StackBlock() {
  const { t } = useTranslation('pages')

  return (
    <section id="stack" className={styles.section}>
      <SectionTitle command="cat stack.txt" title={t('skills.title')} />

      <dl className={`${styles.panel} ${styles.stack}`}>
        {stack.map((row) => (
          <div key={row.area} style={{ display: 'contents' }}>
            <dt>
              <span className="screen-only">{row.area}</span>
              <span className="print-only">{row.label}</span>
            </dt>

            <dd>{row.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
