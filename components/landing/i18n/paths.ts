// Language <-> address rules, shared by server and browser code.
// French lives at the root ("/apps"), English and German under a prefix ("/en/apps", "/de/apps").

export const LANGS = ["fr", "en", "de"] as const
export type Lang = (typeof LANGS)[number]
export const PREFIXED_LANGS = ["en", "de"] as const

export const isLang = (v: unknown): v is Lang => typeof v === "string" && (LANGS as readonly string[]).includes(v)

/** Language of an address: "/en/apps" -> "en", "/apps" -> "fr". */
export function langFromPath(pathname: string): Lang {
  const seg = pathname.split("/")[1]
  return seg === "en" || seg === "de" ? seg : "fr"
}

/** Same page in another language: localizePath("/en/apps?x=1#a", "de") -> "/de/apps?x=1#a". */
export function localizePath(href: string, lang: Lang): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href
  const bare = href.replace(/^\/(en|de)(?=\/|$|\?|#)/, "") || "/"
  if (lang === "fr") return bare
  if (bare === "/" || bare.startsWith("/?") || bare.startsWith("/#")) return `/${lang}${bare.slice(1)}`
  return `/${lang}${bare}`
}
