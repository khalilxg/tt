"use client"

import { Block, List, Media, PageHero, Rail, Rows, Section, Shell } from "@/components/landing/kit"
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
        <div className="o-container c-contact">
          <div className="c-contact_bar c-text -body-regular">
            <a className="u-hover-underline" href={`mailto:${general.email}`}>
              {general.email}
            </a>
            <a className="u-hover-underline" href="#message">
              {p.form.message.split("/")[0].trim()} ↓
            </a>
          </div>
          <aside className="c-contact_aside">
            <p className="c-text -body-regular">
              <span className="u-glyph" aria-hidden="true">🔹</span> {p.direct}
            </p>
            <List
              items={[
                { title: p.emailLabel, description: general.email },
                { title: p.hqLabel, description: p.hq },
              ]}
            />
            <Media src="/teamred-hd.jpg" alt={p.imageAlt} ratio="4 / 5" speed="-0.04" natural />
          </aside>
          <div className="c-contact_main">
            <p className="c-text -body-regular">
              <span className="u-glyph" aria-hidden="true">🔹</span> {p.formLabel}
            </p>
            <h2 className="c-heading -h2 u-margin-top-sm">{p.formTitle}</h2>
            <div className="u-margin-top-lg">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Section theme="black" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block label={p.first.label} title={p.first.title} theme="black" paragraphs={[p.first.paragraph]} half />
        <div className="u-margin-top-lg">
          <Rows items={p.first.steps} />
        </div>
      </Section>
    </Shell>
  )
}
