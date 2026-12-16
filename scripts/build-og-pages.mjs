// Builds components/landing/og-pages.json: title, description and share-image data for every page in every language.
// Run: node scripts/build-og-pages.mjs   (then: python3 scripts/make-og-images.py)
import { readFileSync, writeFileSync } from "node:fs"
import ts from "typescript"

const load = (file) => {
  const js = ts.transpileModule(readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText
  const mod = { exports: {} }
  new Function("module", "exports", "require", js)(mod, mod.exports, () => ({}))
  return mod.exports
}
const dicts = {
  fr: load("components/landing/i18n/fr.ts").default,
  en: load("components/landing/i18n/en.ts").default,
  de: load("components/landing/i18n/de.ts").default,
}
const { articleMeta, articles } = load("components/landing/articles.ts")
const { solutionMeta, solutions, solutionLabels } = load("components/landing/solutions.ts")

// Search-friendly page titles (the site adds " | AIBC")
const TITLES = {
  fr: {
    home: "AIBC · Transformation digitale, Cloud privé & IA en Tunisie",
    "ai-solutions": "Solutions IA & Data en Tunisie",
    "cloud-solutions": "Cloud privé & infrastructure sécurisée en Tunisie",
    "custom-software": "Développement web & cloud sur mesure en Tunisie",
    "case-studies": "Études de cas : transformation digitale",
    blog: "Blog : cloud, IA et automatisation",
    consultation: "Consultation digitale · Contact",
    apps: "Apps à la demande sur serveur dédié",
    cat: (c) => `${c} · apps open source hébergées`,
    sector: (s) => `${s} · solutions numériques`,
    tags: "Cloud privé · IA & Data · Web & Cloud · Apps à la demande",
  },
  en: {
    home: "AIBC · Digital transformation, private cloud & AI in Tunisia",
    "ai-solutions": "AI & Data solutions in Tunisia",
    "cloud-solutions": "Private cloud & secure infrastructure in Tunisia",
    "custom-software": "Custom web & cloud development in Tunisia",
    "case-studies": "Case studies: digital transformation",
    blog: "Blog: cloud, AI and automation",
    consultation: "Digital consultation · Contact",
    apps: "Apps on demand on a dedicated server",
    cat: (c) => `${c} · hosted open-source apps`,
    sector: (s) => `${s} · digital solutions`,
    tags: "Private cloud · AI & Data · Web & Cloud · Apps on demand",
  },
  de: {
    home: "AIBC · Digitale Transformation, Private Cloud & KI in Tunesien",
    "ai-solutions": "KI- & Datenlösungen in Tunesien",
    "cloud-solutions": "Private Cloud & sichere Infrastruktur in Tunesien",
    "custom-software": "Individuelle Web- & Cloud-Entwicklung in Tunesien",
    "case-studies": "Fallstudien: digitale Transformation",
    blog: "Blog: Cloud, KI und Automatisierung",
    consultation: "Digitale Beratung · Kontakt",
    apps: "Apps auf Abruf auf dediziertem Server",
    cat: (c) => `${c} · gehostete Open-Source-Apps`,
    sector: (s) => `${s} · digitale Lösungen`,
    tags: "Private Cloud · KI & Daten · Web & Cloud · Apps auf Abruf",
  },
}

const short = (s, n = 160) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n)).replace(/[,:;.]$/, "") + "…")
const local = (lang, path) => (lang === "fr" ? path : path === "/" ? `/${lang}` : `/${lang}${path}`)
/** Long titles (articles) wrapped into short lines for the share image. */
const wrapLines = (text, max = 20) => {
  const out = []
  for (const w of text.split(" ")) {
    const last = out[out.length - 1]
    if (last && (last + " " + w).length <= max) out[out.length - 1] = last + " " + w
    else out.push(w)
  }
  return out.slice(0, 4)
}

const themes = ["red", "black", "white"]
const pages = []
for (const [lang, t] of Object.entries(dicts)) {
  const T = TITLES[lang]
  const nav = t.common.nav // [AI, Cloud, Web, Apps, Cases, Blog]
  const add = (key, path, theme, lines, title, name, eyebrow, description) =>
    pages.push({ key, lang, path: local(lang, path), theme, lines, title, name, eyebrow, description: short(description), tags: T.tags })

  add("home", "/", "red", ["AIBC®", "Digital"], T.home, "AIBC", t.common.tagline, t.home.description)
  add("ai-solutions", "/ai-solutions", "red", t.ai.heroLines, T["ai-solutions"], nav[0], t.ai.lead, t.ai.description)
  add("cloud-solutions", "/cloud-solutions", "black", t.cloud.heroLines, T["cloud-solutions"], nav[1], t.cloud.eyebrow, t.cloud.description)
  add("custom-software", "/custom-software", "white", t.web.heroLines, T["custom-software"], nav[2], t.web.eyebrow, t.web.description)
  add("case-studies", "/case-studies", "red", t.cases.heroLines, T["case-studies"], nav[4], t.cases.lead, t.cases.description)
  add("blog", "/blog", "black", t.blog.heroLines, T.blog, nav[5], t.blog.eyebrow, t.blog.description)
  add("consultation", "/consultation", "white", t.contact.heroLines, T.consultation, t.common.consultation, t.contact.lead, t.contact.description)
  add("apps", "/apps", "black", t.apps.heroLines, T.apps, nav[3], t.apps.lead, t.apps.description)
  Object.entries(t.apps.cats).forEach(([slug, c], i) =>
    add(`apps-${slug}`, `/apps/${slug}`, themes[i % 3], c.lines, T.cat(c.title), c.title, `${nav[3]} · ${c.short}`, c.description),
  )
  Object.entries(t.sectors.items).forEach(([slug, s], i) =>
    add(`secteurs-${slug}`, `/secteurs/${slug}`, themes[(i + 1) % 3], s.lines, T.sector(s.title), s.title, s.lead, s.description),
  )
  solutionMeta.forEach((m, i) => {
    const so = solutions[lang][m.slug]
    add(`solutions-${m.slug}`, `/solutions/${m.slug}`, themes[(i + 2) % 3], so.lines, so.title, so.name, `${solutionLabels[lang].section} · ${so.lead}`, `${so.lead} ${so.intro}`)
  })
  articleMeta.forEach((m, i) => {
    const a = articles[lang][m.slug]
    add(`blog-${m.slug}`, `/blog/${m.slug}`, themes[i % 3], wrapLines(a.title), a.title, a.title, `${nav[5]} · ${a.category}`, a.lead)
    pages[pages.length - 1].article = { date: m.date, image: m.image }
  })
}

writeFileSync("components/landing/og-pages.json", JSON.stringify(pages, null, 2) + "\n")
console.log(pages.length, "pages")
