import { useTranslation } from 'react-i18next'

import styles from '../main-page.module.css'
import { SectionTitle } from './section-title'

interface IProjectItem {
  label: string;
  link?: string;
  status: string;
  role: string;
  description: string;
  tags: string[];
}

const projectList: IProjectItem[] = [
  {
    label: 'LessonGo',
    link: 'https://lessongo.org/',
    status: 'beta',
    role: 'Founder / Solo Full-Stack Developer',
    description: 'All-in-one SaaS for schools and tutors: manage students, classes, lessons, grades and the entire school in one place. Designed and built solo, from architecture to deployment, using Next.js, React, TypeScript, NestJS and PostgreSQL.',
    tags: ['nextjs', 'react', 'typescript', 'nestjs', 'postgresql'],
  },
];

export function ProjectsBlock() {
  const { t } = useTranslation('pages')

  return (
    <section id="projects" className={styles.section}>
      <SectionTitle command="ls ~/side-projects" title={t('projects.title')} />

      {projectList.map((project) => (
        <div key={project.label} className={styles.panel} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div className={styles.projectHead}>
            {project.link ? (
              <a className={styles.company} href={project.link} target="_blank" rel="noreferrer">{project.label}</a>
            ) : (
              <span className={styles.company}>{project.label}</span>
            )}

            <span className={styles.headBadge}>{project.status}</span>
          </div>

          <div className={styles.acc}>{project.role}</div>
          <p className={styles.description}>{project.description}</p>

          <ul className={`${styles.tags} screen-only`} aria-label="Tags">
            {project.tags.map((tag) => (
              <li key={tag}>#{tag}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
