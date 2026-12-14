"use client"

import { Block, Button, Media, PageHero, Rail, Section, Shell, ToolHead } from "@/components/landing/kit"
import { useT } from "@/components/landing/i18n"

const postMeta = [
  { image: "/cvv.png", minutes: 8 },
  { image: "/cloud.png", minutes: 12 },
  { image: "/rhh.jpg", minutes: 6 },
]

export default function BlogPage() {
  const p = useT().blog
  return (
    <Shell footer={{ thanks: p.thanks }}>
      <PageHero lines={p.heroLines} eyebrow={p.eyebrow} description={p.description} actions={[{ label: p.ctaRead, href: "#articles" }]} />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white" id="articles">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text={p.rail} glyph="🔷" />
        <div className="o-container">
          <article className="c-feature">
            <ToolHead index={p.featured.index} label={p.featured.label} description={p.featured.short} title={p.featured.title} />
            <div className="c-feature_grid">
              <Media
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80"
                alt={p.featured.imageAlt}
              />
              <div className="c-feature_side">
                <p className="c-text -body-medium">{p.featured.text}</p>
                <Button label={p.featured.cta} href="/consultation" stroke />
              </div>
            </div>
          </article>

          <div className="c-posts u-margin-top-xl">
            {p.posts.map((post, i) => (
              <article className="c-post" key={i}>
                <Media src={postMeta[i].image} alt={post.title} ratio="4 / 3" caption={post.category} />
                <span className="c-post_meta c-text -label-small">
                  <span>{post.date}</span>
                  <span>
                    {postMeta[i].minutes} min {p.readTime}
                  </span>
                </span>
                <h2 className="c-heading -h3">{post.title}</h2>
                <p className="c-text -body-regular">{post.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Section theme="black" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block label={p.decisions.label} title={p.decisions.title} theme="black" paragraphs={p.decisions.paragraphs}>
          <Media
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=85"
            alt={p.decisions.imageAlt}
            ratio="16 / 7"
          />
          <Button label={p.decisions.cta} href="/consultation" />
        </Block>
      </Section>
    </Shell>
  )
}
