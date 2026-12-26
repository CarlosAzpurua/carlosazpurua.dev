import { useLang } from '../i18n'
import NeuralCanvas from './NeuralCanvas'
import Character from './Character'
import styles from './Hero.module.css'

export default function Hero() {
  const { t } = useLang()
  return (
    <section id="home" className={styles.hero}>
      <NeuralCanvas />

      {/* Gradient vignette bottom */}
      <div className={styles.vignette} />

      {/* Only the content keeps a maximum width; the background fills the screen */}
      <div className={styles.stage}>
        <div className={styles.inner}>
          <div className={styles.badge}>
            <span className={styles.dot} />
            {t('Smartjob Ambassador · Argentina')}
          </div>

          <h1 className={styles.title}>
            <span className={styles.line1}>Charlie</span>
            <span className={styles.line2}>Tech<span className={styles.accent}>.</span></span>
          </h1>

          <p className={styles.sub}>
            {t('Sr. Fullstack Engineer · Web Products & Architecture')}
          </p>
          <p className={styles.extra}>{t('Security-minded · AI-assisted')}</p>
          <p className={styles.tagline}>Think Twice, Code Once</p>

          <div className={styles.actions}>
            <a href="#projects" className={styles.btnPrimary}>{t('View Projects ↓')}</a>
            <a href="#contact" className={styles.btnGhost}>{t('Get in touch')}</a>
          </div>

          <div className={styles.scroll}>
            <span className={styles.scrollLine} />
            <span className={styles.scrollText}>{t('scroll')}</span>
          </div>
        </div>

        {/* Developer image — right side */}
        <div className={styles.imageWrap}>
          <div className={styles.imageGlow} />
          <Character className={styles.devImage} />
        </div>
      </div>
    </section>
  )
}
