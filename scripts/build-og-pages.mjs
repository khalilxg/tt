// Builds components/landing/og-pages.json from the French texts (components/landing/i18n/fr.ts).
// Run: node scripts/build-og-pages.mjs   (then: python3 scripts/make-og-images.py)
import { readFileSync, writeFileSync } from "node:fs"
import ts from "typescript"

const src = readFileSync("components/landing/i18n/fr.ts", "utf8")
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText
const mod = { exports: {} }
new Function("module", "exports", js)(mod, mod.exports)
const fr = mod.exports.default

const short = (s, n = 175) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n)).replace(/[,:;]$/, "") + "…")

const pages = [
  { key: "home", path: "/", theme: "red", lines: ["AIBC®", "Digital"], title: "AIBC - Transformation Digitale & Solutions Innovantes", eyebrow: fr.common.tagline, description: fr.home.description },
  { key: "ai-solutions", path: "/ai-solutions", theme: "red", lines: fr.ai.heroLines, title: "IA & Data", eyebrow: fr.ai.lead, description: fr.ai.description },
  { key: "cloud-solutions", path: "/cloud-solutions", theme: "black", lines: fr.cloud.heroLines, title: fr.cloud.lead, eyebrow: fr.cloud.eyebrow, description: fr.cloud.description },
  { key: "custom-software", path: "/custom-software", theme: "white", lines: fr.web.heroLines, title: fr.web.lead, eyebrow: fr.web.eyebrow, description: fr.web.description },
  { key: "case-studies", path: "/case-studies", theme: "red", lines: fr.cases.heroLines, title: "Études de cas", eyebrow: fr.cases.lead, description: fr.cases.description },
  { key: "blog", path: "/blog", theme: "black", lines: fr.blog.heroLines, title: "Blog & Insights", eyebrow: fr.blog.eyebrow, description: fr.blog.description },
  { key: "consultation", path: "/consultation", theme: "white", lines: fr.contact.heroLines, title: "Consultation Digitale", eyebrow: fr.contact.lead, description: fr.contact.description },
  { key: "apps", path: "/apps", theme: "black", lines: fr.apps.heroLines, title: "Apps à la demande", eyebrow: fr.apps.lead, description: fr.apps.description },
]
const themes = ["red", "black", "white"]
Object.entries(fr.apps.cats).forEach(([slug, c], i) =>
  pages.push({ key: `apps-${slug}`, path: `/apps/${slug}`, theme: themes[i % 3], lines: c.lines, title: `${c.title} · Apps`, eyebrow: `Apps à la demande · ${c.short}`, description: c.description }),
)
Object.entries(fr.sectors.items).forEach(([slug, s], i) =>
  pages.push({ key: `secteurs-${slug}`, path: `/secteurs/${slug}`, theme: themes[(i + 1) % 3], lines: s.lines, title: s.title, eyebrow: s.lead, description: s.description }),
)

for (const p of pages) p.description = short(p.description)
writeFileSync("components/landing/og-pages.json", JSON.stringify(pages, null, 2) + "\n")
console.log(pages.length, "pages")
