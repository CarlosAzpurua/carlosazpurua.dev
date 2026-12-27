import { useLang } from '../i18n'
import { centerOf, useSettings, type Settings } from '../settings'
import styles from './LangSwitch.module.css'

const OPTIONS: { lang: Settings['lang']; short: string; name: string }[] = [
  { lang: 'en', short: 'EN', name: 'English' },
  { lang: 'es', short: 'ES', name: 'Español' },
]

export default function LangSwitch() {
  const { picked, pick } = useSettings()
  const { t } = useLang()
  return (
    <div className={styles.switch} role="group" aria-label={t('Language')}>
      {OPTIONS.map(o => (
        <button
          key={o.lang}
          type="button"
          lang={o.lang}
          aria-label={o.name}
          aria-pressed={picked.lang === o.lang}
          className={picked.lang === o.lang ? styles.active : ''}
          onClick={e => pick({ lang: o.lang }, centerOf(e.currentTarget))}
        >
          {o.short}
        </button>
      ))}
    </div>
  )
}
