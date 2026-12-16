// Structured data (schema.org JSON-LD) read by Google for rich results:
// site name + logo, breadcrumbs, organization details and services.
import pages from "./og-pages.json"
import { LINKEDIN_URL, general } from "./content"
import { SITE_URL } from "./seo"

const ORG_ID = `${SITE_URL}/#organization`
const SITE_ID = `${SITE_URL}/#website`
type Page = (typeof pages)[number]
const byKey = Object.fromEntries(pages.map((p) => [p.key, p])) as Record<string, Page>
const abs = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`)

/** Company + website: on every page. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "AIBC",
      legalName: "AIBC SARL",
      alternateName: "AIBC Digital",
      url: `${SITE_URL}/`,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icons/aibc-512.png`, width: 512, height: 512 },
      image: `${SITE_URL}/og/home.png`,
      description: byKey.home.description,
      email: general.email,
      address: { "@type": "PostalAddress", addressLocality: "Tunis", addressCountry: "TN" },
      areaServed: ["TN", "Worldwide"],
      sameAs: [LINKEDIN_URL],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: general.email,
        availableLanguage: ["French", "English", "German"],
      },
      knowsAbout: ["Cloud privé", "Intelligence artificielle", "Data & BI", "Développement web", "Automatisation", "ERP", "E-commerce"],
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      name: "AIBC",
      alternateName: "AIBC Digital",
      url: `${SITE_URL}/`,
      inLanguage: "fr-FR",
      publisher: { "@id": ORG_ID },
    },
  ],
}

const SERVICE_PAGES = new Set(["ai-solutions", "cloud-solutions", "custom-software", "apps", "consultation"])

/** Per page: breadcrumb trail, plus a Service description on service pages. */
export function pageGraph(key: string) {
  const p = byKey[key]
  if (!p || key === "home") return null
  const crumbs: { name: string; url: string }[] = [{ name: "AIBC", url: abs("/") }]
  if (key.startsWith("apps-")) crumbs.push({ name: byKey.apps.title, url: abs("/apps") })
  crumbs.push({ name: p.title.replace(" · Apps", ""), url: abs(p.path) })

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${abs(p.path)}#webpage`,
      url: abs(p.path),
      name: p.title,
      description: p.description,
      inLanguage: "fr-FR",
      isPartOf: { "@id": SITE_ID },
      about: { "@id": ORG_ID },
      primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}/og/${p.key}.png`, width: 1200, height: 630 },
      breadcrumb: { "@id": `${abs(p.path)}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${abs(p.path)}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
    },
  ]
  if (SERVICE_PAGES.has(key) || key.startsWith("apps-")) {
    graph.push({
      "@type": "Service",
      name: p.title.replace(" · Apps", ""),
      serviceType: p.eyebrow,
      description: p.description,
      url: abs(p.path),
      provider: { "@id": ORG_ID },
      areaServed: ["TN", "Worldwide"],
      availableLanguage: ["fr", "en", "de"],
    })
  }
  return { "@context": "https://schema.org", "@graph": graph }
}

export function JsonLd({ data }: { data: object | null }) {
  if (!data) return null
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
}
