import { useLang, type Lang } from '../i18n'
import styles from './LangSwitch.module.css'

const OPTIONS: { lang: Lang; short: string; name: string }[] = [
  { lang: 'en', short: 'EN', name: 'English' },
  { lang: 'es', short: 'ES', name: 'Español' },
]

export default function LangSwitch() {
  const { picked, pickLang, t } = useLang()
  return (
    <div className={styles.switch} role="group" aria-label={t('Language')}>
      {OPTIONS.map(o => (
        <button
          key={o.lang}
          type="button"
          lang={o.lang}
          aria-label={o.name}
          aria-pressed={picked === o.lang}
          className={picked === o.lang ? styles.active : ''}
          onClick={e => {
            const r = e.currentTarget.getBoundingClientRect()
            pickLang(o.lang, { x: r.left + r.width / 2, y: r.top + r.height / 2 })
          }}
        >
          {o.short}
        </button>
      ))}
    </div>
  )
}
