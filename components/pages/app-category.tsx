"use client"

import Link from "next/link"
import type { CSSProperties } from "react"
import { Block, Button, PageHero, Rail, Section, SectionHeading, Shell, Steps } from "@/components/landing/kit"
import { appCategories, categoryBySlug, type AppCategorySlug } from "@/components/landing/apps"
import { useT } from "@/components/landing/i18n"

export default function AppCategoryPage({ slug }: { slug: AppCategorySlug }) {
  const t = useT()
  const p = t.apps
  const cat = categoryBySlug[slug]
  const text = p.cats[slug]
  const index = appCategories.findIndex((c) => c.slug === slug)
  const others = appCategories.filter((c) => c.slug !== slug)
  const packHref = `/consultation?pack=${slug}#formulaire`

  return (
    <Shell footer={{ thanks: p.thanks }}>
      <PageHero
        variant={index % 2 ? "mirror" : "split"}
        lines={text.lines}
        eyebrow={`${p.eyebrow} · ${String(index + 1).padStart(2, "0")}`}
        lead={text.title}
        description={text.description}
        actions={[
          { label: p.category.ctaPack, href: packHref },
          { label: p.category.ctaAll, href: "/apps#catalogue" },
        ]}
      />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text={text.title} glyph="🔷" />
        <div className="o-container">
          <Block label={p.category.appsLabel} title={text.short} half />
          <ul className="c-applist u-margin-top-lg" data-scroll data-scroll-offset="5%">
            {cat.apps.map((app, i) => (
              <li className="c-applist_item" style={{ "--index": i } as CSSProperties} key={app.name}>
                <span className="c-applist_index c-text -label-small">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="c-applist_name c-heading -h2">{app.name}</h3>
                <p className="c-applist_desc c-text -body-medium">{p.appDesc[app.name as keyof typeof p.appDesc]}</p>
                <span className="c-applist_badge c-text -label-small">{p.category.oneClick}</span>
              </li>
            ))}
          </ul>
          <div className="u-margin-top-lg">
            <Button label={p.category.ctaPack} href={packHref} />
          </div>
        </div>
      </section>

      <Section theme="black" className="u-padding-bottom-2xl">
        <SectionHeading title={[p.heroLines[0], p.heroLines[1]]} left={p.server.index} right={p.server.label} as="p" />
        <Block label={p.category.includedLabel} title={p.category.includedTitle} theme="black" />
        <div className="u-margin-top-lg">
          <Steps items={p.category.included} />
        </div>
      </Section>

      <Section theme="white" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block label={p.category.other} half />
        <ul className="c-list -showcase u-margin-top-sm" data-scroll>
          {others.map((c, i) => (
            <li className="c-list_item c-text -body-regular" style={{ "--index": i } as CSSProperties} key={c.slug}>
              <Link className="c-list_item_inner u-hover-underline" href={`/apps/${c.slug}`}>
                <span className="c-list_title c-text -body-regular">{p.cats[c.slug].title}</span>
                <span className="c-list_description c-text -body-regular">{p.cats[c.slug].short}</span>
                <span className="c-list-anchor">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </Shell>
  )
}
