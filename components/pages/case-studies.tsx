"use client"

import { Block, Button, Chips, Media, PageHero, Section, Shell } from "@/components/landing/kit"
import { useT } from "@/components/landing/i18n"

const images = [
  "https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?auto=format&fit=crop&w=1800&q=80",
  "https://images.unsplash.com/photo-1557853197-aefb550b6fdc?auto=format&fit=crop&w=1800&q=80",
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=80",
]

export default function CaseStudiesPage() {
  const p = useT().cases
  return (
    <Shell footer={{ thanks: p.thanks }}>
      <PageHero
        variant="mirror"
        lines={p.heroLines}
        eyebrow={p.eyebrow}
        lead={p.lead}
        description={p.description}
        actions={[{ label: p.cta, href: "/consultation" }]}
      />

      <section className="u-relative u-padding-top-xl u-padding-bottom-2xl" data-theme="white">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <div className="o-container">
          {p.studies.map((study, i) => (
            <article className="c-case" key={i}>
              <div className="c-case_head c-text -body-regular">
                <span>
                  {String(i + 1).padStart(2, "0")} · {study.client}
                </span>
                <Chips items={study.tags} />
              </div>
              <h2 className="c-case_title c-heading -h2">{study.title}</h2>
              <Media src={images[i]} alt={study.title} ratio="16 / 7" speed="-0.07" />
              <div className="c-case_foot">
                <dl className="c-pair c-text -body-medium">
                  <div>
                    <dt className="c-text -body-regular">{p.challenge}</dt>
                    <dd>{study.challenge}</dd>
                  </div>
                  <div>
                    <dt className="c-text -body-regular">{p.target}</dt>
                    <dd>{study.result}</dd>
                  </div>
                </dl>
                <ul className="c-hero_links">
                  <li>
                    <Button label={p.ctaSimilar} href="/consultation" stroke />
                  </li>
                </ul>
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
