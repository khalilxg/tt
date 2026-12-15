"use client"

import { Block, Button, Lines, Media, MorchedShowcase, PageHero, Rail, Rows, Section, ShapesBand, Shell, Timeline, ToolHead } from "@/components/landing/kit"
import { useT } from "@/components/landing/i18n"

const images = [
  "https://images.prismic.io/codiste-website/658bc1f0531ac2845a26f11d_InnovationsinReal-TimeObjectDetectionSystems.webp?auto=format,compress",
  "https://alhena.ai/blog/content/images/size/w1200/2025/05/Cover-Image.jpg",
  "https://www.geeky-gadgets.com/wp-content/uploads/2024/07/NEW-Excel-Formulas-2024.webp",
]

export default function AISolutionsPage() {
  const t = useT()
  const p = t.ai
  return (
    <Shell footer={{ thanks: p.thanks }}>
      <PageHero
        variant="mirror"
        lines={p.heroLines}
        eyebrow={p.eyebrow}
        lead={p.lead}
        description={p.description}
        actions={[
          { label: p.ctaStart, href: "/consultation" },
          { label: p.ctaSolutions, href: "#solutions" },
        ]}
      />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white" id="solutions">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text={p.rail} glyph="🔷" />
        <div className="o-container">
          {p.solutions.map((s, i) => (
            <article className={`c-feature ${i % 2 ? "-reverse" : ""}`} key={i}>
              <ToolHead index={String(i + 1).padStart(2, "0")} label={s.label} description={s.description} title={s.title} />
              <div className="c-feature_grid">
                <Media src={images[i]} alt={s.title} />
                <div className="c-feature_side">
                  <Lines items={s.features} />
                  <Button label={t.common.learnMore} href="/consultation" stroke />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Section theme="white" className="u-padding-bottom-2xl">
        <MorchedShowcase compact />
      </Section>

      <ShapesBand kind="inview" index="End-to-End" label={p.approach.right} description={p.approach.title} title={`${p.approach.heading[0]} ${p.approach.heading[1]}`} />

      <Section theme="black" className="u-padding-top-xl u-padding-bottom-2xl">
        <Timeline label={p.approach.label} title={p.approach.title} items={p.approach.steps} />
      </Section>

      <Section theme="white" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block label={p.usage.label} title={p.usage.title} paragraphs={p.usage.paragraphs}>
          <Media
            src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1600&q=85"
            alt={p.usage.imageAlt}
            ratio="16 / 7"
            caption={p.usage.caption}
          />
        </Block>
      </Section>

      <Section theme="black" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block label={p.trust.label} title={p.trust.title} paragraphs={p.trust.paragraphs} theme="black" />
        <div className="u-margin-top-lg">
          <Rows items={p.trust.steps} />
        </div>
      </Section>
    </Shell>
  )
}
