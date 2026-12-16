import type { MetadataRoute } from "next"
import pages from "@/components/landing/og-pages.json"
import { SITE_URL, languageAlternates, ogImage, type OgPage } from "@/components/landing/seo"

const abs = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`)

// Every page in every language, each listing its other-language versions.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return (pages as OgPage[]).map((p) => {
    const depth = p.path.replace(/^\/(en|de)(?=\/|$)/, "").split("/").filter(Boolean).length
    return {
      url: abs(p.path),
      lastModified: p.article ? new Date(p.article.date) : now,
      changeFrequency: p.article ? "yearly" : "monthly",
      priority: depth === 0 ? 1 : depth === 1 ? 0.8 : 0.6,
      alternates: {
        languages: Object.fromEntries(Object.entries(languageAlternates(p.key)).map(([l, path]) => [l, abs(path)])),
      },
      images: [`${SITE_URL}${ogImage(p)}`],
    }
  })
}
