import type { MetadataRoute } from "next"
import pages from "@/components/landing/og-pages.json"
import { SITE_URL } from "@/components/landing/seo"

// Every page, so search engines find the apps and sector pages too.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return pages.map((p) => ({
    url: p.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${p.path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: p.path === "/" ? 1 : p.path.split("/").length > 2 ? 0.6 : 0.8,
    images: [`${SITE_URL}/og/${p.key}.png`],
  }))
}
