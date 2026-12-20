import { useTranslation } from 'react-i18next'

import styles from '../main-page.module.css'
import { SectionTitle } from './section-title'

const practices = [
  { name: 'context', text: 'AI-ready repos: CLAUDE.md, rules and skills' },
  { name: 'agents', text: 'custom subagents for design, code and review' },
  { name: 'review', text: 'AI-powered code review in CI/CD' },
  { name: 'mcp', text: 'internal MCP servers connecting agents to company systems' },
  { name: 'local-llm', text: 'self-hosted models for private code' },
]

const tools = ['Claude Code', 'Claude API', 'Cursor', 'Copilot', 'Ollama', 'vLLM', 'LM Studio']

export function AIBlock() {
  const { t } = useTranslation('pages')

  return (
    <section id="ai" className={styles.section}>
      <SectionTitle command="tree ~/ai-native" title={t('ai.title')} />

      <div className={`${styles.panel} ${styles.aiBox}`}>
        <ul className={styles.tree}>
          <li className={`${styles.acc} screen-only`}>ai-native/</li>

          {practices.map((item, index) => (
            <li key={item.name} className={styles.treeItem}>
              <span className={`${styles.dim} screen-only`} aria-hidden="true">
                {index === practices.length - 1 ? '└──' : '├──'}
              </span>

              <span className={styles.treeName}>
                {item.name}<span className="screen-only">/</span>
              </span>

              <span className={styles.treeText}>{item.text}</span>
            </li>
          ))}
        </ul>

        <div className={styles.tools}>
          <div className={`${styles.dim} ${styles.small} screen-only`}># daily tools</div>

          <ul className={styles.chips}>
            {tools.map((tool) => (
              <li key={tool} className={styles.chip}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
