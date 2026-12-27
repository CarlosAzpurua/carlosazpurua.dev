import { useSettings } from '../settings'
import es from './es'

export function useLang() {
  const { lang } = useSettings().applied
  // English is the source text; anything without a translation stays as it is
  const t = (text: string) => (lang === 'es' ? es[text] ?? text : text)
  return { lang, t }
}
