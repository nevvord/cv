import {
  AIBlock,
  ContactBlock,
  ExperienceList,
  HeroBlock,
  ProjectsBlock,
  SiteHeader,
  StackBlock,
  StatsBlock,
} from './components'
import styles from './main-page.module.css'

export function MainPage() {
  return (
    <div className={styles.page}>
      <SiteHeader />

      <main className={styles.main}>
        <HeroBlock />
        <StatsBlock />
        <AIBlock />
        <ExperienceList />
        <StackBlock />
        <ProjectsBlock />
        <ContactBlock />
      </main>
    </div>
  )
}
