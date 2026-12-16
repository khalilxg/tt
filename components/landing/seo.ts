// Page titles, descriptions, language versions and share previews (Open Graph / Twitter) for every route.
// Data: og-pages.json (built by scripts/build-og-pages.mjs). Images: public/og/[<lang>/]<key>.png.
import type { Metadata } from "next"
import pages from "./og-pages.json"
import { LANGS, type Lang } from "./i18n/paths"

export const SITE_URL = "https://web.aibc.tn"

export type OgPage = (typeof pages)[number]
const index = new Map(pages.map((p) => [`${p.lang}:${p.key}`, p]))

export function getPage(key: string, lang: Lang = "fr"): OgPage | undefined {
  return index.get(`${lang}:${key}`)
}

export const ogImage = (p: OgPage) => (p.lang === "fr" ? `/og/${p.key}.png` : `/og/${p.lang}/${p.key}.png`)
const OG_LOCALE: Record<Lang, string> = { fr: "fr_FR", en: "en_US", de: "de_DE" }

/** Addresses of the same page in every language, for hreflang tags and the sitemap. */
export function languageAlternates(key: string): Record<string, string> {
  const out: Record<string, string> = {}
  for (const l of LANGS) {
    const p = getPage(key, l)
    if (p) out[l] = p.path
  }
  if (out.fr) out["x-default"] = out.fr
  return out
}

export function pageMetadata(key: string, lang: Lang = "fr"): Metadata {
  const p = getPage(key, lang)
  if (!p) return {}
  const fullTitle = key === "home" ? p.title : `${p.title} | AIBC`
  const image = { url: ogImage(p), width: 1200, height: 630, alt: fullTitle }
  return {
    title: key === "home" ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: { canonical: p.path, languages: languageAlternates(key) },
    openGraph: {
      type: key.startsWith("blog-") ? "article" : "website",
      siteName: "AIBC",
      locale: OG_LOCALE[lang],
      alternateLocale: LANGS.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      url: p.path,
      title: fullTitle,
      description: p.description,
      images: [image],
      ...(p.article ? { publishedTime: p.article.date } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: p.description, images: [image.url] },
  }
}
