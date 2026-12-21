"use client"

/*
 * AIBC homepage, foundation-editorial style: serif headlines, mission, areas of work,
 * figures, a case study and a partner call to action. Illustrations are drawn in code
 * (scripts/make-illustrations.py) in the site palette.
 */

import type { CSSProperties } from "react"
import { sectorUrls } from "./content"
import { useLang } from "./i18n"
import { Link, Shell, ThemeToggler } from "./kit"
import { APP_COUNT, Feed, ProductsAndSecurity } from "./showcase"
import { solutionMeta } from "./solutions"

const AREAS = [
  { img: "/illustrations/roadmap.png", href: "/solutions/transformation-digitale" },
  { img: "/illustrations/private-cloud.png", href: "/cloud-solutions" },
  { img: "/illustrations/apps-dashboard.png", href: "/apps" },
  { img: "/illustrations/security.png", href: "/solutions/hebergement-cloud" },
]

export function partnerHref(label: string) {
  return `/consultation?subject=${encodeURIComponent(label)}#formulaire`
}

export default function FoundationHome() {
  const { t } = useLang()
  const f = t.home.foundation
  const study = t.cases.studies[0]
  const figures = [APP_COUNT, solutionMeta.length, 3, 1]

  return (
    <Shell>
      {/* ---------------- Hero ---------------- */}
      <section className="u-relative f-hero" data-theme="white">
        <ThemeToggler hero />
        <div className="o-container f-hero_grid">
        <div className="f-hero_inner">
          <p className="f-eyebrow">{f.eyebrow}</p>
          <h1 className="f-display">{f.title}</h1>
          <p className="f-dek">{f.dek}</p>
          <div className="f-actions">
            <Link className="f-btn -primary" href={partnerHref(t.common.partner)}>
              {t.common.partner}
            </Link>
            <a className="f-link" href="#mission">
              {f.discover} ↓
            </a>
          </div>
        </div>
        <figure className="f-map">
          <div className="f-map_frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/illustrations/reach-map.png" alt="" width={2000} height={1250} fetchPriority="high" />
          </div>
          <figcaption className="f-caption">{f.caption}</figcaption>
        </figure>
        </div>
      </section>

      {/* ---------------- Mission ---------------- */}
      <section className="u-relative f-mission" data-theme="red" id="mission">
        <ThemeToggler offset="100%" />
        <div className="o-container f-narrow">
          <p className="f-eyebrow">{f.missionLabel}</p>
          <blockquote className="f-quote">
            <p>{f.mission}</p>
            <footer>{f.missionSign}</footer>
          </blockquote>
        </div>
      </section>

      {/* ---------------- Areas of work ---------------- */}
      <section className="u-relative f-areas" data-theme="white">
        <ThemeToggler offset="100%" />
        <div className="o-container">
          <div className="f-section-head">
            <p className="f-eyebrow">{f.areasLabel}</p>
            <h2 className="f-h2">{f.areasTitle}</h2>
          </div>
          <ul className="f-cards">
            {f.areas.map((a, i) => (
              <li key={a.title} style={{ "--index": i } as CSSProperties}>
                <Link className="f-card" href={AREAS[i].href}>
                  <span className="f-card_img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={AREAS[i].img} alt="" width={1200} height={900} loading="lazy" />
                  </span>
                  <span className="f-card_body">
                    <span className="f-h3">{a.title}</span>
                    <span className="f-card_text">{a.text}</span>
                    <span className="f-card_more">{f.more} →</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- Figures ---------------- */}
      <section className="u-relative f-impact" data-theme="black">
        <ThemeToggler offset="100%" />
        <div className="o-container">
          <div className="f-section-head">
            <p className="f-eyebrow">{f.impactLabel}</p>
            <h2 className="f-h2">{f.impactTitle}</h2>
          </div>
          <dl className="f-figures">
            {f.impact.map((label, i) => (
              <div className="f-figure" key={label}>
                <dt>{label}</dt>
                <dd>{figures[i]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------- Case study ---------------- */}
      <section className="u-relative f-story" data-theme="white">
        <ThemeToggler offset="100%" />
        <div className="o-container f-story_grid">
          <div className="f-story_img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/illustrations/finance-dashboard.png" alt="" width={1200} height={900} loading="lazy" />
          </div>
          <div className="f-story_text">
            <p className="f-eyebrow">{f.storyLabel}</p>
            <h2 className="f-h2">{study.title}</h2>
            <p className="f-note">{t.home.showcase.storyNote}</p>
            <h3 className="f-label">{t.cases.challenge}</h3>
            <p className="f-body">{study.challenge}</p>
            <h3 className="f-label">{t.home.showcase.approach}</h3>
            <p className="f-body">{study.result}</p>
            <Link className="f-link" href="/case-studies">
              {t.home.showcase.storyCta} →
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- AIBC products + security ---------------- */}
      <ProductsAndSecurity />

      {/* ---------------- Sectors ---------------- */}
      <section className="u-relative f-sectors" data-theme="white" id="secteurs">
        <ThemeToggler offset="100%" />
        <div className="o-container">
          <div className="f-section-head">
            <p className="f-eyebrow">{t.home.sectors.title}</p>
            <h2 className="f-h2">{t.home.sectors.description}</h2>
          </div>
          <ul className="f-sector-grid">
            {t.home.sectors.items.map((it, i) => (
              <li key={it.title}>
                <Link className="f-sector" href={sectorUrls[i]}>
                  <span className="f-h3">{it.title}</span>
                  <span className="f-sector_desc">{it.description}</span>
                  <span className="f-sector_arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- News ---------------- */}
      <Feed />
    </Shell>
  )
}
