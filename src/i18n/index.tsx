import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { en, type TranslationKey } from './en'
import { bn } from './bn'
import type { Localized } from '@/content/schema'
import { localizeDigits } from '@/lib/utils'

export type Lang = 'en' | 'bn'
export type Theme = 'light' | 'dark'

export interface Preferences {
  lang: Lang
  theme: Theme
  gamification: boolean
  dailyGoal: number
}

const STORAGE_KEY = 'ib9.preferences'

function systemTheme(): Theme {
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

/** Preferences are non-sensitive, so they live in localStorage. Invalid values are ignored. */
export function loadPreferences(): Preferences {
  const fallback: Preferences = { lang: 'en', theme: systemTheme(), gamification: true, dailyGoal: 30 }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const p = JSON.parse(raw) as Partial<Preferences>
    return {
      lang: p.lang === 'bn' ? 'bn' : 'en',
      theme: p.theme === 'dark' || p.theme === 'light' ? p.theme : fallback.theme,
      gamification: typeof p.gamification === 'boolean' ? p.gamification : true,
      dailyGoal: typeof p.dailyGoal === 'number' && p.dailyGoal >= 5 && p.dailyGoal <= 480 ? p.dailyGoal : 30,
    }
  } catch {
    return fallback
  }
}

/** Translate with fallback: Bangla → English → the key itself. */
export function translate(lang: Lang, key: TranslationKey, vars?: Record<string, string | number>): string {
  let s: string = (lang === 'bn' ? bn[key] : undefined) ?? en[key] ?? key
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      s = s.replaceAll(`{${k}}`, typeof v === 'number' ? localizeDigits(v, lang) : v)
    }
  }
  return s
}

interface Ctx {
  prefs: Preferences
  setPrefs: (p: Partial<Preferences>) => void
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string
  /** Pick the learner's language from bilingual content, falling back to English. */
  l: (value: Localized | undefined) => string
  n: (value: number | string) => string
  lang: Lang
}

const I18nContext = createContext<Ctx | null>(null)

export function PreferencesProvider({ children, initial }: { children: ReactNode; initial?: Partial<Preferences> }) {
  const [prefs, setPrefsState] = useState<Preferences>(() => ({ ...loadPreferences(), ...initial }))

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
    } catch {
      /* storage unavailable (private mode) — preferences last for this session only */
    }
    const root = document.documentElement
    root.classList.toggle('dark', prefs.theme === 'dark')
    root.lang = prefs.lang === 'bn' ? 'bn' : 'en'
    root.style.colorScheme = prefs.theme
  }, [prefs])

  const setPrefs = useCallback((p: Partial<Preferences>) => setPrefsState((cur) => ({ ...cur, ...p })), [])

  const value = useMemo<Ctx>(() => {
    const lang = prefs.lang
    return {
      prefs,
      setPrefs,
      lang,
      t: (key, vars) => translate(lang, key, vars),
      l: (v) => (v ? (lang === 'bn' && v.bn ? v.bn : v.en) : ''),
      n: (v) => localizeDigits(v, lang),
    }
  }, [prefs, setPrefs])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): Ctx {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside PreferencesProvider')
  return ctx
}

export type { TranslationKey }
