import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import es from './es'
import { reveal, type Point } from './reveal'

export type Lang = 'en' | 'es'

interface LangValue {
  /** Language on the page right now */
  lang: Lang
  /** Language the visitor picked; the page follows once the character taps the screen */
  picked: Lang
  /** Goes up on every pick */
  changes: number
  /** Where the visitor clicked, used when the character is not on screen */
  clickedAt: Point | null
  pickLang: (lang: Lang, clickedAt: Point | null) => void
  applyLang: (from: Point | null) => void
  t: (text: string) => string
}

const LangContext = createContext<LangValue | null>(null)

function savedLang(): Lang {
  try {
    return localStorage.getItem('lang') === 'es' ? 'es' : 'en'
  } catch {
    return 'en'
  }
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState(savedLang)
  const [pick, setPick] = useState(() => ({ picked: lang, changes: 0, clickedAt: null as Point | null }))
  const { picked } = pick

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const pickLang = useCallback((next: Lang, clickedAt: Point | null) => {
    try {
      localStorage.setItem('lang', next)
    } catch {
      /* storage blocked: the choice lasts until the page closes */
    }
    setPick(p => (p.picked === next ? p : { picked: next, changes: p.changes + 1, clickedAt }))
  }, [])

  const applyLang = useCallback(
    (from: Point | null) => {
      if (picked !== lang) reveal(() => setLang(picked), from)
    },
    [picked, lang],
  )

  const value = useMemo(
    () => ({
      lang,
      ...pick,
      pickLang,
      applyLang,
      // English is the source text; anything without a translation stays as it is
      t: (text: string) => (lang === 'es' ? es[text] ?? text : text),
    }),
    [lang, pick, pickLang, applyLang],
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const value = useContext(LangContext)
  if (!value) throw new Error('useLang must be used inside LangProvider')
  return value
}
