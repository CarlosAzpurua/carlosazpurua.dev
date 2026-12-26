import { useLang } from '../i18n'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeader from './SectionHeader'
import styles from './Stack.module.css'

const GROUPS = [
  {
    title: 'Frontend', color: '#00D4FF',
    desc: 'Product interfaces, design systems and 3D on the web.',
    items: ['TypeScript', 'React', 'Next.js', 'Svelte', 'Gatsby', 'Three.js', 'Tailwind CSS', 'Storybook'],
  },
  {
    title: 'Backend & Delivery', color: '#83CD29',
    desc: 'Services, data, testing and deployment.',
    items: ['Node.js', 'Express', 'MongoDB', 'Jest', 'Heroku', 'GitHub Actions'],
  },
  {
    title: 'Security Architecture', color: '#FF4D8D',
    desc: 'Understanding how systems fail and using existing tools to protect them.',
    items: ['Secure Design', 'Failure & Vulnerability Analysis', 'Risk Management', 'Hardening', 'Cryptography', 'Open-source Security Tools', 'Incident Response'],
  },
  {
    title: 'AI in the Workflow', color: '#7B6FFF',
    desc: 'A complement to the rest of my tools, used daily and improved over time.',
    items: ['AI Agents', 'Token Management', 'Model Integration', 'Cross-project Automation', 'AI Governance'],
  },
]

export default function Stack() {
  const { t } = useLang()
  const { ref, visible } = useScrollReveal()

  return (
    <section id="stack" className={styles.section}>
      <div className={styles.container}>
        <SectionHeader num="04" title="Tech Stack" />
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`${styles.grid} ${visible ? styles.visible : ''}`}
        >
          {GROUPS.map((group, i) => (
            <div key={group.title} className={styles.card} style={{ transitionDelay: `${i * 0.06}s` }}>
              <h3 className={styles.group}>
                <span className={styles.indicator} style={{ background: group.color }} />
                {t(group.title)}
              </h3>
              <p className={styles.desc}>{t(group.desc)}</p>
              <ul className={styles.items}>
                {group.items.map(item => <li key={item} className={styles.name}>{t(item)}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
