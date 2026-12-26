import { useLang } from '../i18n'
import styles from './Marquee.module.css'

const ITEMS = [
  'TypeScript', 'React', 'Next.js', 'Node.js', 'Cybersecurity', 'AI Agents', 'Three.js',
  'Svelte', 'Gatsby', 'Tailwind CSS', 'Storybook', 'MongoDB',
  'Jest', 'Express', 'Heroku', 'Clean Architecture', 'Design Systems',
]

export default function Marquee() {
  const { t } = useLang()
  const doubled = [...ITEMS, ...ITEMS]
  return (
    <div className={styles.wrap}>
      <div className={styles.track}>
        {doubled.map((item, i) => (
          <span key={i} className={styles.item}>
            <span className={styles.dot}>◆</span> {t(item)}
          </span>
        ))}
      </div>
    </div>
  )
}
