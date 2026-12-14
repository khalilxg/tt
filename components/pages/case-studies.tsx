"use client"

import { Block, Button, Chips, Media, PageHero, Rail, Section, Shell, ToolHead } from "@/components/landing/kit"
import { useT } from "@/components/landing/i18n"

const images = [
  "https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1557853197-aefb550b6fdc?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80",
]

export default function CaseStudiesPage() {
  const p = useT().cases
  return (
    <Shell footer={{ thanks: p.thanks }}>
      <PageHero
        lines={p.heroLines}
        eyebrow={p.eyebrow}
        lead={p.lead}
        description={p.description}
        actions={[{ label: p.cta, href: "/consultation" }]}
      />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text={p.rail} glyph="🔷" />
        <div className="o-container">
          {p.studies.map((study, i) => (
            <article className={`c-feature ${i % 2 ? "-reverse" : ""}`} key={i}>
              <ToolHead index={String(i + 1).padStart(2, "0")} label={study.client} description={study.tags.join(" · ")} title={study.title} />
              <div className="c-feature_grid">
                <Media src={images[i]} alt={study.title} caption={study.client} />
                <div className="c-feature_side">
                  <Chips items={study.tags} />
                  <dl className="c-pair c-text -body-regular">
                    <div>
                      <dt>{p.challenge}</dt>
                      <dd>{study.challenge}</dd>
                    </div>
                    <div>
                      <dt>{p.target}</dt>
                      <dd>{study.result}</dd>
                    </div>
                  </dl>
                  <Button label={p.ctaSimilar} href="/consultation" stroke />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Section theme="black" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block label={p.beyond.label} title={p.beyond.title} theme="black" paragraphs={p.beyond.paragraphs}>
          <Button label={p.cta} href="/consultation" />
        </Block>
      </Section>
    </Shell>
  )
}
