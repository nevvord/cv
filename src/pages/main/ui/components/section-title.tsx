import styles from '../main-page.module.css'

interface ISectionTitleProps {
  // Shown on screen as a shell command
  command: string
  // Plain heading used in the print / PDF version
  title: string
}

export function SectionTitle({ command, title }: ISectionTitleProps) {
  return (
    <>
      <h2 className={`${styles.prompt} screen-only`}>$ {command}</h2>
      <h2 className={`${styles.printTitle} print-only`}>{title}</h2>
    </>
  )
}
