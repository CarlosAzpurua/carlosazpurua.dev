import { useLang } from '../i18n'
import Logo from './Logo'
import styles from './Footer.module.css'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Logo size={26} />
        <span className={styles.copy}>© {new Date().getFullYear()} Charlie Tech</span>
        <span className={styles.built}>{t('Built with React + Three.js')}</span>
      </div>
    </footer>
  )
}
