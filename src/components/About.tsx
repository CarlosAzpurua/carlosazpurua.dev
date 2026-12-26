import { useLang } from '../i18n'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeader from './SectionHeader'
import { IMG_IMPROVE } from '../assets/images'
import styles from './About.module.css'

const FACTS = [
  { label: 'Cybersecurity & AI', value: 'Advanced Certification in Cybersecurity', sub: 'Instituto Tecnológico de Buenos Aires (ITBA) · May – Dec 2026' },
  { label: 'Education', value: 'Higher Technician, Industrial Engineering', sub: 'Universidad Tecnológica del Centro (UNITEC)' },
  { label: 'Certificate', value: 'Data Science & Engineering', sub: 'Acámica' },
  { label: 'Languages', value: 'English (Fluent) · Spanish (Native)' },
  { label: 'Focus', value: 'AI Agents · Secure Architecture · Web UI · Design Systems · Team Leadership' },
  { label: 'Passions', value: 'Technology · Physics · Anime' },
]

export default function About() {
  const { t } = useLang()
  const { ref: textRef, visible: textVisible } = useScrollReveal()
  const { ref: sideRef, visible: sideVisible } = useScrollReveal()

  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <SectionHeader num="05" title="About" />

        <div className={styles.grid}>
          <div
            ref={textRef as React.RefObject<HTMLDivElement>}
            className={`${styles.textCol} ${textVisible ? styles.visible : ''}`}
          >
            <p className={styles.bigText}>
              {t("I'm a Senior Software Engineer who grew from building esports apps to leading teams at global companies.")}
            </p>
            <p className={styles.bigText}>
              {t('Along the way, a mentor changed')}{' '}
              <em>{t('how I think about code')}</em>{' '}
              {t('— not just making things work, but making them clean, scalable, and honest.')}
            </p>
            <p className={styles.bigText}>
              {t('I care about architecture, developer experience, and the kind of decisions that compound over time.')}{' '}
              <em>{t("That's what I bring to a team.")}</em>
            </p>

            <div className={styles.imgBlock}>
              <img src={IMG_IMPROVE} height={400} alt="Improving" className={styles.img} />
              <div className={styles.imgCaption}>
                <span className={styles.captionLine} />
                {t('Always improving, always learning')}
              </div>
            </div>
          </div>

          <div
            ref={sideRef as React.RefObject<HTMLDivElement>}
            className={`${styles.sideCol} ${sideVisible ? styles.visible : ''}`}
          >
            {FACTS.map((f, i) => (
              <div
                key={f.label}
                className={styles.fact}
                style={{ transitionDelay: `${i * 0.06}s` }}
              >
                <span className={styles.factLabel}>{t(f.label)}</span>
                <span className={styles.factValue}>{t(f.value)}</span>
                {f.sub && <span className={styles.factSub}>{t(f.sub)}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
