// Page titles, descriptions and share previews (Open Graph / Twitter) for every route.
// Data: og-pages.json (built from the French texts by scripts/build-og-pages.mjs).
// Images: public/og/<key>.png (made by scripts/make-og-images.py).
import type { Metadata } from "next"
import pages from "./og-pages.json"

export const SITE_URL = "https://web.aibc.tn"

type OgPage = (typeof pages)[number]
const byKey = Object.fromEntries(pages.map((p) => [p.key, p])) as Record<string, OgPage>

export function pageMetadata(key: string): Metadata {
  const p = byKey[key]
  if (!p) return {}
  const fullTitle = key === "home" ? p.title : `${p.title} | AIBC`
  const image = { url: `/og/${p.key}.png`, width: 1200, height: 630, alt: fullTitle }
  return {
    title: key === "home" ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: { canonical: p.path },
    openGraph: {
      type: "website",
      siteName: "AIBC",
      locale: "fr_FR",
      alternateLocale: ["en_US", "de_DE"],
      url: p.path,
      title: fullTitle,
      description: p.description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: p.description,
      images: [image.url],
    },
  }
}
