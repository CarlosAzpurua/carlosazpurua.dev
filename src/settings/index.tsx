import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { reveal, type Point } from './reveal'

export interface Settings {
  lang: 'en' | 'es'
  theme: 'dark' | 'light'
}

interface Change {
  /** Goes up on every pick */
  count: number
  kind: keyof Settings
  /** Where the visitor clicked, used when the character is not on screen */
  clickedAt: Point | null
}

interface SettingsValue {
  /** What the page shows right now */
  applied: Settings
  /** What the visitor picked; the page follows once the character taps the screen */
  picked: Settings
  change: Change
  pick: (next: Partial<Settings>, clickedAt: Point | null) => void
  applyPicked: (from: Point | null) => void
}

const SettingsContext = createContext<SettingsValue | null>(null)

function saved<K extends keyof Settings>(key: K, other: Settings[K], fallback: Settings[K]): Settings[K] {
  try {
    return localStorage.getItem(key) === other ? other : fallback
  } catch {
    return fallback
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [applied, setApplied] = useState<Settings>(() => ({
    lang: saved('lang', 'es', 'en'),
    theme: saved('theme', 'light', 'dark'),
  }))
  const [picked, setPicked] = useState(applied)
  const [change, setChange] = useState<Change>({ count: 0, kind: 'lang', clickedAt: null })

  // Before paint, so the wave uncovers a page that is already translated and coloured
  useLayoutEffect(() => {
    document.documentElement.lang = applied.lang
    document.documentElement.dataset.theme = applied.theme
  }, [applied])

  const pick = useCallback(
    (next: Partial<Settings>, clickedAt: Point | null) => {
      const kind = (Object.keys(next) as (keyof Settings)[]).find(k => next[k] !== picked[k])
      if (!kind) return
      const all = { ...picked, ...next }
      try {
        localStorage.setItem(kind, all[kind])
      } catch {
        /* storage blocked: the choice lasts until the page closes */
      }
      setPicked(all)
      setChange(c => ({ count: c.count + 1, kind, clickedAt }))
    },
    [picked],
  )

  const applyPicked = useCallback(
    (from: Point | null) => {
      if (picked !== applied) reveal(() => setApplied(picked), from)
    },
    [picked, applied],
  )

  const value = useMemo(
    () => ({ applied, picked, change, pick, applyPicked }),
    [applied, picked, change, pick, applyPicked],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const value = useContext(SettingsContext)
  if (!value) throw new Error('useSettings must be used inside SettingsProvider')
  return value
}

/** Middle of the clicked element: where the wave starts if the character cannot be seen */
export function centerOf(el: Element): Point {
  const r = el.getBoundingClientRect()
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}
