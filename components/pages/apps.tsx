"use client"

import Link from "next/link"
import type { CSSProperties } from "react"
import { Block, Lines, PageHero, Rail, Rows, Section, ShapesBand, Shell, Timeline } from "@/components/landing/kit"
import { appCategories } from "@/components/landing/apps"
import { useT } from "@/components/landing/i18n"

export default function AppsPage() {
  const p = useT().apps
  return (
    <Shell footer={{ thanks: p.thanks }}>
      <PageHero
        variant="stack"
        lines={p.heroLines}
        eyebrow={p.eyebrow}
        lead={p.lead}
        description={p.description}
        actions={[
          { label: p.ctaCompose, href: "/consultation?pack=server#formulaire" },
          { label: p.ctaCatalog, href: "#catalogue" },
        ]}
      />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text={p.rail} glyph="🔷" />
        <div className="o-container">
          <Timeline label={p.how.label} title={p.how.title} items={p.how.steps} />
        </div>
      </section>

      <div id="serveur">
        <ShapesBand kind="inview" index={p.server.index} label={p.server.label} description={p.server.description} title={p.server.title}>
          <Lines items={p.server.items} />
        </ShapesBand>
      </div>

      <Section theme="black" className="u-padding-top-xl u-padding-bottom-2xl" id="catalogue">
        <Block label={p.catalog.label} title={p.catalog.title} paragraphs={[p.catalog.text]} theme="black" />
        <ul className="c-catalog u-margin-top-lg" data-scroll data-scroll-offset="5%">
          {appCategories.map((cat, i) => (
            <li className="c-catalog_item" style={{ "--index": i } as CSSProperties} key={cat.slug}>
              <Link className="c-catalog_link" href={`/apps/${cat.slug}`}>
                <span className="c-catalog_meta c-text -label-small">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    {cat.apps.length} {p.catalog.appsCount}
                  </span>
                </span>
                <span className="c-catalog_title c-heading -h3">{p.cats[cat.slug].title}</span>
                <span className="c-catalog_short c-text -body-regular">{p.cats[cat.slug].short}</span>
                <span className="c-catalog_apps c-text -body-regular">{cat.apps.map((a) => a.name).join(" · ")}</span>
                <span className="c-catalog_cta c-text -body-regular">{p.catalog.open} ↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section theme="white" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block label={p.open.label} title={p.open.title} paragraphs={p.open.paragraphs} />
        <div className="u-margin-top-lg">
          <Rows items={p.category.included} />
        </div>
      </Section>
    </Shell>
  )
}
