"use client"

import type { CSSProperties } from "react"
import { Block, Button, Glyph, Link, Media, Section, Shell, ThemeToggler } from "@/components/landing/kit"
import { articleMeta, articles, type ArticleSlug } from "@/components/landing/articles"
import { useLang } from "@/components/landing/i18n"
import { ShareOnLinkedIn } from "@/components/landing/showcase"

const LOCALE = { fr: "fr-FR", en: "en-GB", de: "de-DE" } as const

export default function ArticlePage({ slug }: { slug: ArticleSlug }) {
  const { lang, t } = useLang()
  const b = t.blog
  const meta = articleMeta.find((a) => a.slug === slug)!
  const a = articles[lang][slug]
  const date = new Date(meta.date).toLocaleDateString(LOCALE[lang], { day: "numeric", month: "long", year: "numeric" })
  const others = articleMeta.filter((m) => m.slug !== slug)

  return (
    <Shell footer={{ thanks: b.thanks }}>
      <section className="u-relative c-article" data-theme="white">
        <ThemeToggler hero />
        <div className="o-container c-article_head">
          <Link className="c-text -body-regular u-hover-underline c-article_back" href="/blog">
            ← {b.back}
          </Link>
          <p className="c-text -label-small c-article_meta">
            <span>{a.category}</span>
            <span>
              {b.published} <time dateTime={meta.date}>{date}</time> · {meta.minutes} min {b.readTime}
            </span>
          </p>
          <h1 className="c-heading -h2 c-article_title">{a.title}</h1>
          <p className="c-text -body-medium c-article_lead">{a.lead}</p>
          <p className="c-text -body-regular c-article_by">
            <Glyph /> {b.by}
          </p>
          <ShareOnLinkedIn />
        </div>
        <div className="o-container">
          <Media src={meta.image} alt={a.title} ratio="16 / 7" speed="-0.05" />
        </div>
        <div className="o-container c-article_body">
          {a.sections.map((s, i) => (
            <section className="c-article_section" key={i}>
              <h2 className="c-heading -h3">{s.h}</h2>
              {s.p.map((para, j) => (
                <p className="c-text -body-medium" key={j}>
                  {para}
                </p>
              ))}
            </section>
          ))}
          <ShareOnLinkedIn />
        </div>
      </section>

      <Section theme="black" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block label={b.questionLabel} title={b.questionTitle} paragraphs={[b.decisions.paragraphs[1]]} theme="black">
          <Button label={b.decisions.cta} href="/consultation" />
        </Block>
        <div className="u-margin-top-xl">
          <Block label={b.related} half />
          <ul className="c-list -showcase u-margin-top-sm" data-scroll>
            {others.map((m, i) => (
              <li className="c-list_item c-text -body-regular" style={{ "--index": i } as CSSProperties} key={m.slug}>
                <Link className="c-list_item_inner u-hover-underline" href={`/blog/${m.slug}`}>
                  <span className="c-list_title c-text -body-regular">{articles[lang][m.slug].title}</span>
                  <span className="c-list_description c-text -body-regular">{articles[lang][m.slug].category}</span>
                  <span className="c-list-anchor">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </Shell>
  )
}
