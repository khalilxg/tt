"use client"

import { Block, Button, Lines, List, Media, PageHero, Rail, Section, SectionHeading, Shell, Steps, StickyHeading } from "@/components/landing/kit"
import { useT } from "@/components/landing/i18n"

export default function CloudSolutionsPage() {
  const p = useT().cloud
  return (
    <Shell footer={{ thanks: p.thanks }}>
      <PageHero
        lines={p.heroLines}
        eyebrow={p.eyebrow}
        lead={p.lead}
        description={p.description}
        actions={[
          { label: p.ctaExpert, href: "/consultation" },
          { label: p.ctaApproach, href: "#approche" },
        ]}
      />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text={p.rail} glyph="🔷" />
        <div className="o-container">
          <Block label={p.why.label} title={p.why.title} paragraphs={[p.why.paragraph]} />
          <div className="u-margin-top-lg">
            <List items={p.why.items} />
          </div>
        </div>
      </section>

      <Section theme="black" className="u-padding-bottom-2xl">
        <SectionHeading title={[p.public.heading[0], p.public.heading[1]]} left={p.public.left} right={p.public.right} />
        <Block label={p.public.label} title={p.public.title} theme="black">
          <Lines items={p.public.items} />
        </Block>
      </Section>

      <Section theme="white" className="u-padding-top-xl u-padding-bottom-xl" id="approche">
        <Block label={p.continuity.label} title={p.continuity.title} paragraphs={p.continuity.paragraphs}>
          <Media
            src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=85"
            alt={p.continuity.imageAlt}
            ratio="16 / 7"
            caption={p.continuity.caption}
          />
        </Block>
      </Section>

      <section className="u-relative u-padding-bottom-2xl" data-theme="white">
        <StickyHeading title={p.framework.sticky} description={p.framework.stickyDescription} />
        <div className="o-container u-margin-top-sm">
          <Block label={p.framework.label} title={p.framework.title} paragraphs={[p.framework.paragraph]} />
          <div className="u-margin-top-lg">
            <Steps items={p.framework.steps} />
          </div>
          <div className="u-margin-top-lg">
            <Button label={p.framework.cta} href="/consultation" />
          </div>
        </div>
      </section>
    </Shell>
  )
}
