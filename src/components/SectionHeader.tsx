import { useLang } from '../i18n'
import styles from './SectionHeader.module.css'

interface Props {
  num: string
  title: string
  subtitle?: string
}

export default function SectionHeader({ num, title, subtitle }: Props) {
  const { t } = useLang()
  return (
    <div className={styles.header}>
      <div className={styles.top}>
        <span className={styles.num}>{num}</span>
        <h2 className={styles.title}>{t(title)}</h2>
      </div>
      {subtitle && <p className={styles.sub}>{t(subtitle)}</p>}
    </div>
  )
}
