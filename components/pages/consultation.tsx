"use client"

import { Block, List, Media, PageHero, Rail, Section, Shell, Steps } from "@/components/landing/kit"
import { ContactForm } from "@/components/landing/contact-form"
import { general } from "@/components/landing/content"
import { useT } from "@/components/landing/i18n"

export default function ConsultationPage() {
  const t = useT()
  const p = t.contact
  return (
    <Shell footer={{ thanks: p.thanks }}>
      <PageHero
        lines={p.heroLines}
        eyebrow={t.common.locations}
        lead={p.lead}
        description={p.description}
        actions={[
          { label: p.ctaForm, href: "#formulaire" },
          { label: general.email, href: `mailto:${general.email}`, icon: "mail" },
        ]}
      />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white" id="formulaire">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text={p.rail} glyph="🔷" />
        <div className="o-container">
          <Block label={p.formLabel} title={p.formTitle}>
            <ContactForm />
          </Block>

          <div className="u-margin-top-xl">
            <Block label={p.direct} half>
              <List
                items={[
                  { title: p.emailLabel, description: general.email },
                  { title: p.hqLabel, description: p.hq },
                ]}
              />
            </Block>
          </div>
          <div className="u-margin-top-lg">
            <Media src="/teamred-hd.jpg" alt={p.imageAlt} ratio="16 / 9" speed="-0.04" natural />
          </div>
        </div>
      </section>

      <Section theme="black" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block label={p.first.label} title={p.first.title} theme="black" paragraphs={[p.first.paragraph]} />
        <div className="u-margin-top-lg">
          <Steps items={p.first.steps} />
        </div>
      </Section>
    </Shell>
  )
}
