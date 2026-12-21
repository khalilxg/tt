"use client"

/*
 * Homepage sections inspired by large digital-agency homepages (rotating hero messages, a
 * featured story, insights, a technologies band and one figure), drawn in AIBC's
 * Locomotive look: same type, same red / black / white, same scroll behaviour.
 */

import { useEffect, useState, type CSSProperties } from "react"
import { appCategories } from "./apps"
import { articleMeta, articles } from "./articles"
import { useLang } from "./i18n"
import { Button, Link, Media, ThemeToggler } from "./kit"
import { sectors } from "./sectors"
import { LINKEDIN_URL } from "./content"
import { solutionMeta } from "./solutions"

/** Unique apps in the catalogue (an app can sit in several categories). */
export const APP_COUNT = new Set(appCategories.flatMap((c) => c.apps.map((a) => a.name))).size

/* ---------------------------------------------------------------- rotating hero line */

export function HeroRotator() {
  const { t } = useLang()
  const items = t.home.showcase.rotate
  const [i, setI] = useState(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => setI((v) => (v + 1) % items.length), 3200)
    return () => window.clearInterval(id)
  }, [items.length])

  // soft fade between lines (no scramble: calmer, always readable)
  const [shown, setShown] = useState(0)
  const [out, setOut] = useState(false)
  useEffect(() => {
    if (i === shown) return
    setOut(true)
    const id = window.setTimeout(() => {
      setShown(i)
      setOut(false)
    }, 500)
    return () => window.clearTimeout(id)
  }, [i, shown])

  return (
    <p className="c-rotator c-text -body-medium">
      <span className="u-screen-reader-text">{items.join(" ")}</span>
      <span className="c-rotator_dot" aria-hidden="true" />
      <span className={`c-rotator_text${out ? " is-out" : ""}`} aria-hidden="true">
        {items[shown]}
      </span>
    </p>
  )
}

/* ---------------------------------------------------------------- featured story */

export function FeaturedStory() {
  const { t } = useLang()
  const s = t.home.showcase
  const study = t.cases.studies[0]
  const finance = sectors.find((x) => x.slug === "finance")!
  return (
    <section className="u-relative o-container c-story u-padding-top-xl u-padding-bottom-2xl" data-theme="black">
      <ThemeToggler offset="100%" />
      <div className="c-story_grid">
        <div className="c-story_text">
          <p className="c-text -label-small c-story_label">
            <span className="u-glyph" aria-hidden="true">🔹</span> {s.storyLabel}
          </p>
          <h2 className="c-heading -h2 c-story_title" data-scroll data-scroll-offset="10%">
            {study.title}
          </h2>
          <p className="c-text -body-regular c-story_note">{s.storyNote} · {study.client.split(":").pop()?.trim()}</p>
          <dl className="c-story_facts">
            <div className="c-story_fact" data-scroll data-scroll-offset="10%">
              <dt className="c-text -label-small">{t.cases.challenge}</dt>
              <dd className="c-text -body-medium">{study.challenge}</dd>
            </div>
            <div className="c-story_fact" data-scroll data-scroll-offset="10%">
              <dt className="c-text -label-small">{s.approach}</dt>
              <dd className="c-text -body-medium">{study.result}</dd>
            </div>
          </dl>
          <ul className="c-story_tags">
            {study.tags.map((tag) => (
              <li className="c-text -label-small" key={tag}>
                {tag}
              </li>
            ))}
          </ul>
          <div className="u-margin-top-md">
            <Button label={s.storyCta} href="/case-studies" icon="arrow-right" stroke />
          </div>
        </div>
        <div className="c-story_media">
          <Media src={finance.images[1]} alt="" ratio="4 / 5" sizes="(min-width: 1000px) 45vw, 100vw" />
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- insights */

export function Insights() {
  const { lang, t } = useLang()
  const s = t.home.showcase
  const locale = lang === "fr" ? "fr-FR" : lang === "de" ? "de-DE" : "en-GB"
  return (
    <section className="u-relative o-container c-insights u-padding-top-xl u-padding-bottom-2xl" data-theme="black">
      <ThemeToggler offset="100%" />
      <div className="c-insights_head">
        <p className="c-text -label-small">
          <span className="u-glyph" aria-hidden="true">🔹</span> {s.insightsLabel}
        </p>
        <h2 className="c-heading -h2">{s.insightsTitle}</h2>
        <Link className="c-text -body-regular u-hover-underline c-insights_all" href="/blog">
          {s.insightsCta} ↗
        </Link>
      </div>
      <ul className="c-insights_list">
        {articleMeta.slice(0, 3).map((m, i) => {
          const a = articles[lang][m.slug]
          return (
            <li className="c-insights_item" style={{ "--index": i } as CSSProperties} key={m.slug} data-scroll data-scroll-offset="10%">
              <Link className="c-insights_card" href={`/blog/${m.slug}`}>
                <span className="c-insights_media">
                  <Media src={m.image} alt="" ratio="4 / 3" speed="0" sizes="(min-width: 1000px) 30vw, 100vw" />
                </span>
                <span className="c-text -label-small c-insights_meta">
                  {a.category} · {new Date(m.date).toLocaleDateString(locale, { year: "numeric", month: "short" })} · {m.minutes} {s.minutes}
                </span>
                <span className="c-heading -h3 c-insights_title">{a.title}</span>
                <span className="c-text -body-regular c-insights_lead">{a.lead}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/* ---------------------------------------------------------------- technologies + figure */

const TECH = [
  "Next.js", "React", "Node.js", "Flutter", "Odoo", "Dolibarr", "WordPress", "WooCommerce", "Nextcloud",
  "PostgreSQL", "Docker", "Kubernetes", "Proxmox", "AWS", "Azure", "Google Cloud", "n8n", "Python",
]

export function TechAndFigure() {
  const { t } = useLang()
  const s = t.home.showcase
  return (
    <section className="u-relative c-tech u-padding-top-xl u-padding-bottom-2xl" data-theme="white">
      <ThemeToggler offset="100%" />
      <div className="o-container">
        <p className="c-text -label-small">
          <span className="u-glyph" aria-hidden="true">🔹</span> {s.techLabel}
        </p>
      </div>
      <div className="c-tech_band" aria-label={s.techLabel}>
        {[0, 1].map((k) => (
          <ul className="c-tech_track" key={k} aria-hidden={k === 1 ? true : undefined}>
            {TECH.map((name) => (
              <li className="c-heading -h3 c-tech_item" key={name}>
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="o-container c-figure">
        <p className="c-figure_number" data-scroll data-scroll-offset="10%">
          {APP_COUNT}
        </p>
        <div className="c-figure_text">
          <p className="c-heading -h3">{s.statLead}</p>
          <p className="c-text -body-medium u-margin-top-2xs">{s.statText}</p>
          <div className="u-margin-top-md">
            <Button label={s.statCta} href="/apps" icon="arrow-right" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- AIBC products + security */

export function ProductsAndSecurity() {
  const { t } = useLang()
  const p = t.home.showcase.products
  const sec = t.home.showcase.security
  return (
    <section className="u-relative o-container c-products u-padding-top-xl u-padding-bottom-2xl" data-theme="white">
      <ThemeToggler offset="100%" />
      <div className="c-products_head">
        <p className="c-text -label-small">
          <span className="u-glyph" aria-hidden="true">🔹</span> {p.label}
        </p>
        <h2 className="c-heading -h2">{p.title}</h2>
        <p className="c-text -body-medium c-products_intro">{p.intro}</p>
      </div>
      <ul className="c-products_list">
        {p.items.map((it, i) => (
          <li className="c-products_card" key={it.title} style={{ "--index": i } as CSSProperties}>
            <span className="c-text -label-small c-products_index">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="c-heading -h3">{it.title}</h3>
            <p className="c-text -body-regular">{it.text}</p>
          </li>
        ))}
      </ul>
      <div className="c-products_actions">
        <Button label={p.cta} href="/consultation" icon="arrow-right" />
        <Button label={p.catalog} href="/apps" icon="doc" stroke />
      </div>

      <div className="c-security" aria-labelledby="aibc-security-title">
        <div className="c-security_head">
          <p className="c-text -label-small">
            <span className="u-glyph" aria-hidden="true">🔒</span> {sec.label}
          </p>
          <h2 className="c-heading -h2" id="aibc-security-title">{sec.title}</h2>
        </div>
        <ul className="c-security_list">
          {sec.items.map((it) => (
            <li className="c-security_item" key={it.title}>
              <h3 className="c-heading -h3">{it.title}</h3>
              <p className="c-text -body-regular">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- LinkedIn */

/** A quiet welcome for visitors who arrive from LinkedIn (referrer or utm_source); dismissible, remembered. */
export function LinkedInWelcome() {
  const { t } = useLang()
  const l = t.home.showcase.linkedin
  const [show, setShow] = useState(false)
  useEffect(() => {
    try {
      if (sessionStorage.getItem("aibc-li-closed")) return
    } catch {}
    const q = new URLSearchParams(window.location.search)
    const fromLinkedIn = /(^|\.)linkedin\.com|lnkd\.in/.test(document.referrer) || /linkedin/i.test(q.get("utm_source") ?? "")
    if (fromLinkedIn) setShow(true)
  }, [])
  if (!show) return null
  const close = () => {
    setShow(false)
    try {
      sessionStorage.setItem("aibc-li-closed", "1")
    } catch {}
  }
  return (
    <div className="c-li-welcome" role="region" aria-label="LinkedIn">
      <span className="c-li-welcome_badge" aria-hidden="true">in</span>
      <p className="c-text -body-regular">{l.welcome}</p>
      <Link className="c-li-welcome_cta c-text -body-regular" href="/consultation#formulaire" onClick={close}>
        {l.cta} →
      </Link>
      <button type="button" className="c-li-welcome_close" onClick={close} aria-label={l.close}>
        ×
      </button>
    </div>
  )
}

/** "Share on LinkedIn" for the current page (LinkedIn reads the page's share image and title). */
export function ShareOnLinkedIn() {
  const { t } = useLang()
  const [url, setUrl] = useState("")
  useEffect(() => setUrl(window.location.origin + window.location.pathname), [])
  return (
    <a
      className="c-li-share c-text -body-regular"
      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url || "https://web.aibc.tn")}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="c-li-welcome_badge" aria-hidden="true">in</span>
      {t.home.showcase.linkedin.share}
    </a>
  )
}

/* ---------------------------------------------------------------- Mastodon-style profile + timeline */

export function Feed() {
  const { lang, t } = useLang()
  const f = t.home.showcase.feed
  const s = t.home.showcase
  const locale = lang === "fr" ? "fr-FR" : lang === "de" ? "de-DE" : "en-GB"
  const [origin, setOrigin] = useState("https://web.aibc.tn")
  useEffect(() => setOrigin(window.location.origin), [])
  const prefix = lang === "fr" ? "" : `/${lang}`
  const posts = [...articleMeta].sort((a, b) => b.date.localeCompare(a.date))
  const stats: [number, string][] = [
    [APP_COUNT, f.stats.apps],
    [solutionMeta.length, f.stats.solutions],
    [articleMeta.length, f.stats.articles],
    [3, f.stats.langs],
  ]

  return (
    <section className="u-relative o-container c-feed u-padding-top-xl u-padding-bottom-2xl" data-theme="red">
      <ThemeToggler offset="100%" />
      <div className="c-feed_head">
        <p className="c-text -label-small">
          <span className="u-glyph" aria-hidden="true">🔹</span> {f.label}
        </p>
        <h2 className="c-heading -h2">{f.title}</h2>
      </div>

      <div className="c-feed_grid">
        {/* profile card */}
        <aside className="c-profile" aria-label={f.name}>
          <div className="c-profile_banner" aria-hidden="true">
            <img src="/teamred-hd.jpg" alt="" loading="lazy" />
          </div>
          <div className="c-profile_body">
            <img className="c-profile_avatar" src="/aibc-logo-square.png" alt="AIBC" width={84} height={84} loading="lazy" />
            <div className="c-profile_actions">
              <Link className="c-profile_btn -primary" href={`/consultation?subject=${encodeURIComponent(f.follow)}#formulaire`}>
                {f.follow}
              </Link>
              <Link className="c-profile_btn" href="/consultation#formulaire">
                {f.write}
              </Link>
            </div>
            <h3 className="c-profile_name">{f.name}</h3>
            <p className="c-profile_handle">
              web.aibc.tn ·{" "}
              <a className="c-profile_li" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
            </p>
            <p className="c-text -body-regular c-profile_bio">{f.bio}</p>
            <p className="c-text -body-regular c-profile_where">📍 {f.where}</p>
            <dl className="c-profile_stats">
              {stats.map(([n, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{n}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>

        {/* timeline */}
        <ol className="c-timeline-feed">
          {posts.map((m) => {
            const a = articles[lang][m.slug]
            const url = `${origin}${prefix}/blog/${m.slug}`
            return (
              <li className="c-post-card" key={m.slug}>
                <article>
                  <header className="c-post-card_head">
                    <img className="c-post-card_avatar" src="/aibc-logo-square.png" alt="" width={46} height={46} loading="lazy" />
                    <div className="c-post-card_who">
                      <strong>{f.name}</strong> <span className="c-post-card_handle">web.aibc.tn</span>
                      <span className="c-post-card_what">{f.article}</span>
                    </div>
                    <time className="c-post-card_time" dateTime={m.date}>
                      {new Date(m.date).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" })}
                    </time>
                  </header>
                  <div className="c-post-card_body">
                    <p className="c-text -body-medium">{a.lead}</p>
                    <Link className="c-post-card_link" href={`/blog/${m.slug}`}>
                      <span className="c-post-card_media">
                        <Media src={m.image} alt="" ratio="16 / 8" speed="0" sizes="(min-width: 1000px) 40vw, 100vw" />
                      </span>
                      <span className="c-post-card_linktext">
                        <span className="c-text -label-small">{a.category} · {m.minutes} {s.minutes}</span>
                        <span className="c-post-card_title">{a.title}</span>
                      </span>
                    </Link>
                  </div>
                  <footer className="c-post-card_bar">
                    <Link className="c-post-card_action" href={`/consultation?subject=${encodeURIComponent(a.title)}#formulaire`}>
                      <span aria-hidden="true">↩</span> {f.reply}
                    </Link>
                    <a
                      className="c-post-card_action"
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span aria-hidden="true">⇄</span> {f.share}
                    </a>
                    <Link className="c-post-card_action -read" href={`/blog/${m.slug}`}>
                      {f.read} →
                    </Link>
                  </footer>
                </article>
              </li>
            )
          })}
          <li className="c-feed_more">
            <Link className="c-profile_btn" href="/blog">
              {f.all}
            </Link>
          </li>
        </ol>
      </div>
    </section>
  )
}
