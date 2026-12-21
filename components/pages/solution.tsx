"use client"

import type { CSSProperties } from "react"
import { Block, Button, Link, PageHero, Rail, Rows, Section, Shell, Timeline } from "@/components/landing/kit"
import { solutionLabels, solutionMeta, solutions, type SolutionSlug } from "@/components/landing/solutions"
import { useLang } from "@/components/landing/i18n"
import { ShareOnLinkedIn } from "@/components/landing/showcase"

const VARIANTS = ["mirror", "stack", "split"] as const

export default function SolutionPage({ slug }: { slug: SolutionSlug }) {
  const { lang, t } = useLang()
  const L = solutionLabels[lang]
  const s = solutions[lang][slug]
  const meta = solutionMeta.find((m) => m.slug === slug)!
  const index = solutionMeta.findIndex((m) => m.slug === slug)
  const quote = `/consultation?pack=${meta.apps[0]}#formulaire`

  return (
    <Shell footer={{ thanks: t.common.thanks }}>
      <PageHero
        variant={VARIANTS[index % VARIANTS.length]}
        lines={s.lines}
        seoTitle={s.title}
        eyebrow={`${L.section} · ${t.common.locations}`}
        lead={s.title}
        description={s.lead}
        actions={[
          { label: L.cta, href: quote },
          { label: L.more, href: meta.related },
        ]}
      />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text={s.name} glyph="🔷" />
        <div className="o-container">
          <Block label={L.deliver} title={s.lead} paragraphs={[s.intro]} />
          <div className="u-margin-top-lg">
            <Rows items={s.deliver} />
          </div>
        </div>
      </section>

      <Section theme="black" className="u-padding-top-xl u-padding-bottom-2xl">
        <Timeline label={L.process} title={t.web.process.stickyDescription} items={t.web.process.steps} />
      </Section>

      <Section theme="white" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block label={L.faq} half />
        <div className="c-faq u-margin-top-md">
          {s.faq.map((f, i) => (
            <details className="c-faq_item" key={i} open={i === 0}>
              <summary className="c-faq_q c-heading -h3">{f.q}</summary>
              <p className="c-faq_a c-text -body-medium">{f.a}</p>
            </details>
          ))}
        </div>

        <div className="u-margin-top-xl">
          <Block label={L.apps} half />
          <ul className="c-list -showcase u-margin-top-sm" data-scroll>
            {meta.apps.map((cat, i) => (
              <li className="c-list_item c-text -body-regular" style={{ "--index": i } as CSSProperties} key={cat}>
                <Link className="c-list_item_inner u-hover-underline" href={`/apps/${cat}`}>
                  <span className="c-list_title c-text -body-regular">{t.apps.cats[cat].title}</span>
                  <span className="c-list_description c-text -body-regular">{t.apps.cats[cat].short}</span>
                  <span className="c-list-anchor">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="u-margin-top-xl">
          <Block label={L.all} half />
          <ul className="c-list -showcase u-margin-top-sm" data-scroll>
            {solutionMeta
              .filter((m) => m.slug !== slug)
              .map((m, i) => (
                <li className="c-list_item c-text -body-regular" style={{ "--index": i } as CSSProperties} key={m.slug}>
                  <Link className="c-list_item_inner u-hover-underline" href={`/solutions/${m.slug}`}>
                    <span className="c-list_title c-text -body-regular">{solutions[lang][m.slug].name}</span>
                    <span className="c-list_description c-text -body-regular">{solutions[lang][m.slug].lead}</span>
                    <span className="c-list-anchor">↗</span>
                  </Link>
                </li>
              ))}
          </ul>
          <div className="u-margin-top-lg c-products_actions">
            <Button label={L.cta} href={quote} />
            <ShareOnLinkedIn />
          </div>
        </div>
      </Section>
    </Shell>
  )
}
