// Structured data (schema.org JSON-LD) read by Google for rich results:
// site name + logo, breadcrumbs, organization details and services.
import { LINKEDIN_URL, general } from "./content"
import { SITE_URL, getPage, ogImage } from "./seo"
import type { Lang } from "./i18n/paths"
import { solutions, type SolutionSlug } from "./solutions"

const ORG_ID = `${SITE_URL}/#organization`
const SITE_ID = `${SITE_URL}/#website`
const LANG_TAG: Record<Lang, string> = { fr: "fr-FR", en: "en", de: "de-DE" }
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
      description: getPage("home")!.description,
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
      inLanguage: ["fr-FR", "en", "de-DE"],
      publisher: { "@id": ORG_ID },
    },
  ],
}

const SERVICE_PAGES = new Set(["ai-solutions", "cloud-solutions", "custom-software", "apps", "consultation"])

/** Per page: breadcrumb trail, plus Service (service pages) or Article (blog posts). */
export function pageGraph(key: string, lang: Lang = "fr") {
  const p = getPage(key, lang)
  if (!p || key === "home") return null
  const home = getPage("home", lang)!
  const crumbs: { name: string; url: string }[] = [{ name: "AIBC", url: abs(home.path) }]
  if (key.startsWith("apps-")) crumbs.push({ name: getPage("apps", lang)!.name, url: abs(getPage("apps", lang)!.path) })
  if (key.startsWith("blog-")) crumbs.push({ name: getPage("blog", lang)!.name, url: abs(getPage("blog", lang)!.path) })
  crumbs.push({ name: p.name, url: abs(p.path) })

  const url = abs(p.path)
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: p.title,
      description: p.description,
      inLanguage: LANG_TAG[lang],
      isPartOf: { "@id": SITE_ID },
      about: { "@id": ORG_ID },
      primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}${ogImage(p)}`, width: 1200, height: 630 },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
    },
  ]
  if (SERVICE_PAGES.has(key) || key.startsWith("apps-") || key.startsWith("solutions-")) {
    graph.push({
      "@type": "Service",
      name: p.name,
      serviceType: p.eyebrow,
      description: p.description,
      url,
      provider: { "@id": ORG_ID },
      areaServed: ["TN", "Worldwide"],
      availableLanguage: ["fr", "en", "de"],
    })
  }
  if (key.startsWith("solutions-")) {
    const so = solutions[lang][key.slice("solutions-".length) as SolutionSlug]
    if (so)
      graph.push({
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: LANG_TAG[lang],
        mainEntity: so.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      })
  }
  if (p.article) {
    const img = p.article.image.startsWith("http") ? p.article.image : `${SITE_URL}${p.article.image}`
    graph.push({
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: p.title,
      description: p.description,
      image: [img, `${SITE_URL}${ogImage(p)}`],
      datePublished: p.article.date,
      dateModified: p.article.date,
      inLanguage: LANG_TAG[lang],
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      mainEntityOfPage: { "@id": `${url}#webpage` },
    })
  }
  return { "@context": "https://schema.org", "@graph": graph }
}

export function JsonLd({ data }: { data: object | null }) {
  if (!data) return null
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
}
