import { useLang } from '../i18n'
import { useEffect, useState } from 'react'
import Logo from './Logo'
import LangSwitch from './LangSwitch'
import styles from './Nav.module.css'

const LINKS = [
  { label: 'What I Do', id: 'focus' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Stack', id: 'stack' },
  { label: 'About', id: 'about' },
]

export default function Nav() {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#home">
        <Logo size={34} />
      </a>

      <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
        {LINKS.map(l => (
          <li key={l.id}>
            <a href={`#${l.id}`} onClick={() => setMenuOpen(false)}>
              {t(l.label)}
            </a>
          </li>
        ))}
        <li>
          <a href="#contact" className={styles.cta} onClick={() => setMenuOpen(false)}>
            {t('Contact')}
          </a>
        </li>
      </ul>

      <LangSwitch />

      <button
        className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`}
        onClick={() => setMenuOpen(v => !v)}
        aria-label={t('Toggle menu')}
      >
        <span /><span /><span />
      </button>
    </nav>
  )
}
