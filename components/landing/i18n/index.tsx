"use client"

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"
import fr, { type Dict } from "./fr"
import en from "./en"
import de from "./de"

export const LANGS = ["fr", "en", "de"] as const
export type Lang = (typeof LANGS)[number]

const dicts: Record<Lang, Dict> = { fr, en, de }
const STORAGE_KEY = "aibc-lang"

type Ctx = { lang: Lang; t: Dict; setLang: (l: Lang) => void }
const LangContext = createContext<Ctx>({ lang: "fr", t: fr, setLang: () => {} })

const isLang = (v: unknown): v is Lang => typeof v === "string" && (LANGS as readonly string[]).includes(v)

/** Picks the language from ?lang=, then the visitor's saved choice, then the browser, else French. */
function detect(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get("lang")
    if (isLang(q)) return q
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {
    /* storage unavailable */
  }
  for (const l of navigator.languages ?? [navigator.language]) {
    const short = l?.slice(0, 2).toLowerCase()
    if (isLang(short)) return short
  }
  return "fr"
}

export function LangProvider({ children }: { children: ReactNode }) {
  // Server render and first paint are French; the detected language applies right after.
  const [lang, setLangState] = useState<Lang>("fr")

  useEffect(() => {
    const l = detect()
    if (l !== "fr") setLangState(l)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      window.localStorage.setItem(STORAGE_KEY, l)
    } catch {
      /* storage unavailable */
    }
  }, [])

  return <LangContext.Provider value={{ lang, t: dicts[lang], setLang }}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}

/** Current dictionary. */
export function useT() {
  return useContext(LangContext).t
}

export function LangSwitch({ className = "", tabIndex }: { className?: string; tabIndex?: number }) {
  const { lang, setLang, t } = useLang()
  return (
    <div className={`c-lang ${className}`} role="group" aria-label={t.common.language}>
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          className="c-lang_btn"
          aria-pressed={lang === l}
          lang={l}
          title={dicts[l].langName}
          tabIndex={tabIndex}
          onClick={() => setLang(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
