"use client"

import { Block, Button, Link, Media, PageHero, Rail, Section, Shell } from "@/components/landing/kit"
import { articleMeta } from "@/components/landing/articles"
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
      <PageHero variant="stack" lines={p.heroLines} eyebrow={p.eyebrow} description={p.description} actions={[{ label: p.ctaRead, href: "#articles" }]} />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white" id="articles">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text={p.rail} glyph="🔷" />
        <div className="o-container">
          <article>
            <Media
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=80"
              alt={p.featured.imageAlt}
              ratio="16 / 7"
              caption={`${p.featured.index} · ${p.featured.label}`}
            />
            <div className="c-featured_meta">
              <span className="c-text -body-regular">{p.featured.index}</span>
              <div>
                <h2 className="c-heading -h2">
                  <Link className="u-hover-underline" href={`/blog/${articleMeta[0].slug}`}>
                    {p.featured.title}
                  </Link>
                </h2>
                <p className="c-text -body-medium u-margin-top-sm">{p.featured.text}</p>
              </div>
              <Button label={p.read} href={`/blog/${articleMeta[0].slug}`} stroke />
            </div>
          </article>

          <div className="c-posts u-margin-top-2xl">
            {p.posts.map((post, i) => (
              <article className="c-post" key={i}>
                <Link className="c-post_link" href={`/blog/${articleMeta[i + 1].slug}`}>
                <span className="c-post_meta c-text -label-small">
                  <span>{post.date}</span>
                  <span>
                    {postMeta[i].minutes} min {p.readTime}
                  </span>
                </span>
                <Media src={postMeta[i].image} alt={post.title} ratio="4 / 5" caption={post.category} />
                <h2 className="c-heading -h3">{post.title}</h2>
                <p className="c-text -body-regular">{post.excerpt}</p>
                <span className="c-text -body-regular u-hover-underline">{p.read} ↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Section theme="black" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block label={p.decisions.label} title={p.decisions.title} theme="black" paragraphs={p.decisions.paragraphs}>
          <Button label={p.decisions.cta} href="/consultation" />
        </Block>
      </Section>
    </Shell>
  )
}
