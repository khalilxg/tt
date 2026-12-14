"use client"

import { Block, Button, List, Media, PageHero, Rail, Rows, Section, SectionHeading, ShapesBand, Shell, Steps, StickyHeading, Timeline } from "@/components/landing/kit"
import { useT } from "@/components/landing/i18n"

export default function CustomSoftwarePage() {
  const p = useT().web
  return (
    <Shell footer={{ thanks: p.thanks }}>
      <PageHero
        lines={p.heroLines}
        eyebrow={p.eyebrow}
        lead={p.lead}
        description={p.description}
        actions={[
          { label: p.ctaStart, href: "/consultation" },
          { label: p.ctaExpertise, href: "#expertise" },
        ]}
      />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text={p.rail} glyph="🔷" />
        <div className="o-container">
          <Block label={p.impact.label} title={p.impact.title} paragraphs={p.impact.paragraphs} />
          <div className="u-margin-top-lg">
            <List items={p.impact.items} />
          </div>
          <div className="u-margin-top-lg">
            <Media
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=85"
              alt={p.impact.imageAlt}
              ratio="16 / 7"
            />
          </div>
        </div>
      </section>

      <Section theme="black" className="u-padding-bottom-2xl" id="expertise">
        <SectionHeading title={[p.expertise.heading[0], p.expertise.heading[1]]} left={p.expertise.left} right={p.expertise.right} />
        <Rows items={p.expertise.steps} />
      </Section>

      <ShapesBand kind="progress" index={p.durable.label} label={p.durable.label} description={p.durable.paragraph} title={p.durable.title}>
        <Steps numbered={false} items={p.durable.steps} />
      </ShapesBand>

      <section className="u-relative u-padding-bottom-2xl" data-theme="white">
        <StickyHeading title={p.process.sticky} description={p.process.stickyDescription} />
        <div className="o-container u-margin-top-sm">
          <Timeline label={p.process.sticky} title={p.process.stickyDescription} items={p.process.steps} />
          <div className="u-margin-top-lg">
            <Button label={p.process.cta} href="/consultation" />
          </div>
        </div>
      </section>
    </Shell>
  )
}
