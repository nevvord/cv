import { useTranslation } from "react-i18next";

import styles from '../main-page.module.css'
import { SectionTitle } from './section-title'

interface IExperienceItem {
  label: string;
  link?: string;
  description: string;
  period: {
    from: Date;
    // Omit `to` for the current position
    to?: Date;
  };
  position: {
    label: string;
  };
  tags: string[];
}

const experienceList: IExperienceItem[] = [
  {
    label: 'Topnetics',
    tags: ['nextjs', 'nestjs', 'postgresql', 'aws-sst', 'claude-code', 'mcp'],
    link: 'https://topnetics.com/',
    description: 'Leading a full-stack team of 5–8 engineers at a B2B SaaS company. Designed and delivered 3 products from scratch in under a year, owning the architecture end-to-end: React/Next.js and TypeScript on the frontend, Node.js/NestJS, PostgreSQL/Prisma and AWS (SST) on the backend. Built an AI-native engineering workflow for the team: AI-ready repository context (CLAUDE.md, rules, skills), custom subagents, review skills and workflows, internal MCP servers connecting agents to company systems, AI-powered code review in CI/CD, and self-hosted local LLMs for private code, increasing delivery speed by more than 3x. Hired and mentored engineers and set team standards for AI-assisted design and development.',
    position: {
      label: 'Tech Lead / Team Lead'
    },
    period: {
      from: new Date(2025, 10, 1),
    },
  },
  {
    label: 'Arbipay',
    tags: ['react', 'aws', 'payments', 'kyc', 'crypto'],
    link: 'https://arbitaspay.com/',
    description: 'Developed a payment terminal system from scratch as a Full-Stack Developer and Frontend Team Lead, building complex modules for camera-based identity verification, passport scanning, cash acceptor, and printer integration using React (frontend) and AWS (backend). Led a team of 5 developers, organized meetings, conducted training, and presented demos to investors. Later led a full-stack team of 5 as Team Lead on a crypto banking application, taking it from inception to MVP/beta with React, MUI and TanStack Query on the frontend and AWS (Lambda, SQS, EventBridge, VPC, RDS, RDS Proxy, S3) on the backend.',
    position: {
      label: 'Full-Stack Developer / Team Lead'
    },
    period: {
      from: new Date(2023, 2, 16),
      to: new Date(2025, 10, 1),
    },
  },
  {
    label: 'Planhat',
    tags: ['vue', 'angular'],
    link: 'https://www.planhat.com/',
    description: 'Refactored legacy Angular modules into reusable VueJS components as a Full-Stack Developer. Overcame challenges with legacy code by decomposing it into modular, performant solutions, meeting tight deadlines. Improved UI components, enhancing application efficiency and developer productivity.',
    position: {
      label: 'Full-Stack Developer'
    },
    period: {
      from: new Date(2022, 10, 1),
      to: new Date(2023, 2, 15),
    },
  },
  {
    label: 'Arbitas',
    tags: ['react', 'websockets', 'keycloak'],
    link: 'https://www.arbitas.com/',
    description: 'Built a frontend application from scratch for banking system integration using React, WebSockets, HTTP requests, and Keycloak for authentication. Focused on delivering a seamless UI for real-time interactions with banking APIs, collaborating with an international team.',
    position: {
      label: 'Full-Stack Developer'
    },
    period: {
      from: new Date(2019, 11, 21),
      to: new Date(2022, 9, 30),
    },
  },
  {
    label: 'Personal Startup: AdBot',
    tags: ['nodejs', 'bots', 'sales'],
    description: 'Created a bot that parses notice boards and notifies users about new listings, enabling them to respond first. Built the full solution, from development to deployment, and successfully sold it to clients, gaining hands-on sales experience.',
    position: {
      label: 'Founder / Full-Stack Developer'
    },
    period: {
      from: new Date(2020, 1, 1),
      to: new Date(2020, 11, 31),
    },
  },
  {
    label: 'MOBIOS',
    tags: ['vue', 'nextjs', 'e-commerce'],
    link: 'https://mobios.school/',
    description: 'Built a Vue.js/Next.js e-commerce application later reused as a template for other online stores.',
    position: {
      label: 'Frontend Developer'
    },
    period: {
      from: new Date(2019, 5, 22),
      to: new Date(2019, 11, 20),
    },
  },
  {
    label: 'OLZ Group',
    tags: ['fullstack', 'devops'],
    description: 'Co-developed a rentals and services notice board startup across frontend and backend, including server setup and security fixes.',
    position: {
      label: 'Full-Stack Developer'
    },
    period: {
      from: new Date(2018, 9, 16),
      to: new Date(2019, 5, 20),
    },
  },
];

function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export function ExperienceList() {
  const { t } = useTranslation('pages')

  return (
    <section id="experience" className={styles.section}>
      <SectionTitle command="git log --career" title={t('experience.title')} />

      <ol className={styles.log}>
        {experienceList.map((element) => (
          <li key={element.label} className={styles.commit}>
            <div className={`${styles.graph} screen-only`} aria-hidden="true">
              <span className={styles.graphNode}>*</span>
              <span className={styles.graphLine} />
            </div>

            <div className={styles.commitBody}>
              <div className={styles.commitHead}>
                {element.link ? (
                  <a className={styles.company} href={element.link} target="_blank" rel="noreferrer">
                    {element.label}
                  </a>
                ) : (
                  <span className={styles.company}>{element.label}</span>
                )}

                {!element.period.to && (
                  <span className={`${styles.headBadge} screen-only`}>(HEAD → current)</span>
                )}

                <span className={`${styles.dim} ${styles.small}`}>
                  {formatDate(element.period.from)} – {element.period.to ? formatDate(element.period.to) : 'Present'}
                </span>
              </div>

              <div className={styles.acc}>{element.position.label}</div>
              <p className={styles.description}>{element.description}</p>

              <ul className={`${styles.tags} screen-only`} aria-label="Tags">
                {element.tags.map((tag) => (
                  <li key={tag}>#{tag}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
