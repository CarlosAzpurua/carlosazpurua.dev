import { useLang } from '../i18n'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeader from './SectionHeader'
import styles from './Focus.module.css'

const AREAS = [
  {
    title: 'Building it. Pushing it further.',
    desc: 'I\'ve spent 7+ years building things for the web, and I still love getting into the code. Most days that means React, TypeScript and Node.js. I enjoy building with people just as much: throwing ideas around, working through the tricky parts together and learning from each other\'s code reviews. I\'ve led teams too, and what drives me is shipping something we\'re all proud of.',
    path: ['Web UI Developer', 'Frontend', 'Fullstack', 'Tech Lead & Smartjob Ambassador'],
  },
  {
    title: 'Security as architecture',
    desc: 'For me, security starts with the architecture: understanding how systems fail, including the new risks AI brings, then getting the most out of existing tools to protect information.',
    points: ['Failure analysis', 'Risk-aware design', 'Proven security tooling'],
  },
  {
    title: 'AI in my daily toolkit',
    desc: 'AI complements my work and fits in with the rest of the tools I use every day. I pay attention to how tokens are spent and managed, and keep refining how I put it to use.',
    points: ['AI agents alongside my tools', 'Efficient token use', 'Continuous improvement'],
  },
]

export default function Focus() {
  const { t } = useLang()
  const { ref, visible } = useScrollReveal()

  return (
    <section id="focus" className={styles.section}>
      <div className={styles.container}>
        <SectionHeader num="01" title="What I Do" />
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`${styles.grid} ${visible ? styles.visible : ''}`}
        >
          {AREAS.map((area, i) => (
            <article key={area.title} className={styles.card} style={{ transitionDelay: `${i * 0.08}s` }}>
              <h3 className={styles.title}>{t(area.title)}</h3>
              <p className={styles.desc}>{t(area.desc)}</p>
              {area.path ? (
                <ol className={styles.path} aria-label={t('Career path')}>
                  {area.path.map(step => <li key={step}>{t(step)}</li>)}
                </ol>
              ) : (
                <ul className={styles.points}>
                  {area.points?.map(p => <li key={p}>{t(p)}</li>)}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
