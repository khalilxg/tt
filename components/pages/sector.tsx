"use client"

import Link from "next/link"
import type { CSSProperties } from "react"
import { Block, Button, Media, PageHero, Rows, Section, Shell } from "@/components/landing/kit"
import { categoryOfApp, sectorBySlug, sectors, type SectorSlug } from "@/components/landing/sectors"
import { useT } from "@/components/landing/i18n"

const VARIANTS = ["split", "mirror", "stack"] as const

export default function SectorPage({ slug }: { slug: SectorSlug }) {
  const t = useT()
  const s = t.sectors
  const text = s.items[slug]
  const data = sectorBySlug[slug]
  const index = sectors.findIndex((x) => x.slug === slug)
  const allApps = [...new Set(data.projects.flat())]
  const projectHref = (apps: string[]) => `/consultation?apps=${encodeURIComponent(apps.join(","))}#formulaire`

  return (
    <Shell footer={{ thanks: t.common.thanks }}>
      <PageHero
        variant={VARIANTS[index % VARIANTS.length]}
        lines={text.lines}
        eyebrow={`${s.eyebrow} · ${String(index + 1).padStart(2, "0")}`}
        lead={text.lead}
        description={text.description}
        actions={[
          { label: s.ctaProject, href: projectHref(allApps) },
          { label: s.ctaAllApps, href: "/apps" },
        ]}
      />

      <Section theme="white" className="u-padding-top-xl u-padding-bottom-2xl">
        <Media src={data.images[0]} alt={text.imageAlt} ratio="16 / 7" speed="-0.07" caption={text.title} />
        <div className="u-margin-top-xl">
          <Block label={s.challengesLabel} title={text.lead} half />
          <div className="u-margin-top-lg">
            <Rows items={text.challenges} />
          </div>
        </div>
      </Section>

      <Section theme="black" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block label={s.projectsLabel} title={s.projectsTitle} paragraphs={[s.note]} theme="black" />
        <ol className="c-projects u-margin-top-lg" data-scroll data-scroll-offset="5%">
          {text.projects.map((p, i) => (
            <li className="c-projects_item" style={{ "--index": i } as CSSProperties} key={p.title}>
              <span className="c-projects_index c-heading-serif -medium">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="c-heading -h3 c-projects_title">{p.title}</h3>
              <p className="c-text -body-regular c-projects_text">{p.text}</p>
              <div className="c-projects_apps">
                <p className="c-text -label-small">{s.appsUsed}</p>
                <div className="c-chips c-text">
                  {data.projects[i].map((app) => (
                    <Link key={app} href={`/apps/${categoryOfApp[app]}`}>
                      {app}
                    </Link>
                  ))}
                </div>
              </div>
              <Button label={s.ctaProject} href={projectHref(data.projects[i])} stroke />
            </li>
          ))}
        </ol>
      </Section>

      <Section theme="white" className="u-padding-top-xl u-padding-bottom-2xl">
        <Media src={data.images[1]} alt={text.image2Alt} ratio="21 / 9" speed="-0.06" />
        <div className="u-margin-top-xl">
          <Block label={s.other} half />
          <ul className="c-list -showcase u-margin-top-sm" data-scroll>
            {sectors
              .filter((x) => x.slug !== slug)
              .map((x, i) => (
                <li className="c-list_item c-text -body-regular" style={{ "--index": i } as CSSProperties} key={x.slug}>
                  <Link className="c-list_item_inner u-hover-underline" href={`/secteurs/${x.slug}`}>
                    <span className="c-list_title c-text -body-regular">{s.items[x.slug].title}</span>
                    <span className="c-list_description c-text -body-regular">{s.items[x.slug].lead}</span>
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
