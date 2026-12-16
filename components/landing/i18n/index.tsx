"use client"

import { createContext, useCallback, useContext, useEffect, type ReactNode } from "react"
import { usePathname, useRouter } from "next/navigation"
import fr, { type Dict } from "./fr"
import en from "./en"
import de from "./de"
import { LANGS, isLang, langFromPath, localizePath, type Lang } from "./paths"

export { LANGS, localizePath, type Lang }

const dicts: Record<Lang, Dict> = { fr, en, de }
const STORAGE_KEY = "aibc-lang"

type Ctx = { lang: Lang; t: Dict; setLang: (l: Lang) => void }
const LangContext = createContext<Ctx>({ lang: "fr", t: fr, setLang: () => {} })

/**
 * The address decides the language ("/en/..." English, "/de/..." German, otherwise French),
 * so each language is rendered on the server and search engines can index all three.
 */
export function LangProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/"
  const router = useRouter()
  const lang = langFromPath(pathname)

  // Older links like "/?lang=en" move to the matching address
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("lang")
    if (isLang(q) && q !== lang) router.replace(localizePath(window.location.pathname, q))
  }, [lang, router])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback(
    (l: Lang) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, l)
      } catch {
        /* storage unavailable */
      }
      const { pathname: p, search, hash } = window.location
      router.push(localizePath(p + search + hash, l))
    },
    [router],
  )

  return <LangContext.Provider value={{ lang, t: dicts[lang], setLang }}>{children}</LangContext.Provider>
}

/** Turns "/apps" into the address for the current language ("/en/apps"). */
export function useLocalize() {
  const { lang } = useContext(LangContext)
  return useCallback((href: string) => localizePath(href, lang), [lang])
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
