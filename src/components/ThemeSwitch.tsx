import { useLang } from '../i18n'
import { centerOf, useSettings } from '../settings'
import styles from './ThemeSwitch.module.css'

export default function ThemeSwitch() {
  const { picked, pick } = useSettings()
  const { t } = useLang()
  const next = picked.theme === 'dark' ? 'light' : 'dark'
  const label = t(next === 'light' ? 'Switch to light mode' : 'Switch to dark mode')

  return (
    <button
      type="button"
      className={styles.button}
      aria-label={label}
      title={label}
      onClick={e => pick({ theme: next }, centerOf(e.currentTarget))}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {next === 'light' ? (
          <>
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
          </>
        ) : (
          <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z" />
        )}
      </svg>
    </button>
  )
}
