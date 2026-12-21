"use client"

/*
 * AIBC homepage.
 * Layout, class names and scroll behaviour are ported from the Locomotive Scroll
 * landing page (packages/landing in github.com/locomotivemtl/locomotive-scroll, MIT, © Locomotive Inc.).
 * Colours are AIBC's: logo red #FF3131, white, black, and the logo blue #38B6FF as a small accent.
 */

import type { CSSProperties, ReactNode } from "react"
import { sectorUrls } from "./content"
import { useT } from "./i18n"
import { FeaturedStory, Feed, HeroRotator, ProductsAndSecurity, TechAndFigure } from "./showcase"
import { Button, FadeText, HeroTitle, Icon, Link, List, Mark, SectionHeading, Shell, ThemeToggler } from "./kit"

// Display order of `home.services`: consulting, cloud and security first; AI comes in last, gently
const SERVICE_ORDER = [3, 1, 2, 6, 4, 5, 0]

// Homepage services -> their pages, in the same order as `home.services`
const SERVICE_URLS = [
  "/ai-solutions",
  "/solutions/hebergement-cloud",
  "/solutions/creation-site-web",
  "/solutions/transformation-digitale",
  "/solutions/developpement-application",
  "/apps/analytics",
  "/apps",
]

function HeroLinks() {
  const t = useT()
  return (
    <nav className="c-hero_nav">
      <ul className="c-hero_links">
        <li className="c-hero_links_item">
          <Button label={t.common.ctaConsult} icon="arrow-right" href="/consultation" />
        </li>
        <li className="c-hero_links_item">
          <Button label={t.home.ctaCases} icon="doc" href="/case-studies" stroke />
        </li>
      </ul>
    </nav>
  )
}

function FeatureCell({
  area,
  index,
  title,
  description,
  extra,
}: {
  area: string
  index: string
  title: string
  description: string
  extra?: Record<string, unknown>
}) {
  return (
    <div className={`c-features-grid_cell ${area}`} data-scroll data-scroll-offset="10%" {...extra}>
      <div className="c-features-grid_cell_ratio">
        <div className="c-features-grid_cell_inner">
          <span className="c-features-grid_index c-text -label-small">{index}</span>
          <h3 className="c-features-grid_title c-heading -h3">{title}</h3>
          <p className="c-features-grid_desc c-text -body-regular">{description}</p>
        </div>
      </div>
    </div>
  )
}

function LinkCell({ area, href, label, icon }: { area: string; href: string; label: string; icon: ReactNode }) {
  return (
    <div className={`c-features-grid_cell ${area} -link`} data-scroll data-scroll-offset="10%">
      <div className="c-features-grid_cell_ratio">
        <Link href={href} className="c-features-grid_link">
          <span className="u-screen-reader-text">{label}</span>
          <span className="c-features-grid_icon-container">
            <Icon icon="arrow-external" className="c-features-grid_icon" />
            <Icon icon="arrow-external" className="c-features-grid_icon" />
          </span>
        </Link>
        <div className="c-features-grid_cell_inner -logo">
          <span className="c-features-grid_title c-text -body-regular" aria-hidden="true">
            <span className="c-features-grid_title_label">{label}</span>
            <span className="c-features-grid_title_label">{label}</span>
          </span>
          {icon}
        </div>
      </div>
    </div>
  )
}

const shapes = ["-first", "-second", "-third", "-fourth", "-fifth", "-sixth"]

export default function AibcLanding() {
  const t = useT()
  const h = t.home
  return (
    <Shell>

          {/* ---------------- Hero (red) ---------------- */}
          <section className="o-container u-relative" data-theme="red">
            <ThemeToggler hero />
            <div className="c-hero">
              <div className="c-hero_sticky">
                <figure className="c-hero_photo">
                  <img src="/teamred-hd.jpg" alt="" width={1476} height={830} fetchPriority="high" />
                </figure>
                <div className="c-hero_main">
                  <div className="c-hero_heading">
                    <HeroTitle />
                    <div className="c-hero_description_container fadeInText -red">
                      <FadeText className="c-text -body-medium u-max-w440 c-hero_description" offset="10%,30%">
                        {h.description}
                      </FadeText>
                      <p className="c-hero_version c-text -body-medium u-clipped" data-scroll data-scroll-offset="25%">
                        <span className="u-glyph" aria-hidden="true">🔹</span>
                        <span>{t.common.locations}</span>
                      </p>
                      <HeroRotator />
                    </div>
                  </div>
                  <HeroLinks />
                </div>
              </div>
            </div>
          </section>

          {/* ---------------- Services (white) ---------------- */}
          <section className="u-relative" data-theme="white">
            <ThemeToggler offset="100%,0" />

            <div className="c-rail" data-module-rail data-rail-direction="-1" data-scroll data-scroll-call="toggleRail" data-scroll-repeat>
              <div className="c-rail_inner" data-rail="container" aria-hidden="true">
                <div data-rail="pattern">
                  <p className="c-rail_item" data-rail-item>
                    {h.rail} ({new Date().getFullYear()})
                    <span className="c-rail_glyph" aria-hidden="true">🟥</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="o-container">
              <List items={SERVICE_ORDER.map((i) => ({ ...h.services[i], url: SERVICE_URLS[i] }))} modifier="-perks" link />

              <div className="o-grid -gutters -col-4@from-medium u-margin-top-xl u-margin-bottom-3xl">
                <div className="o-grid_item u-gc-2/5@from-medium">
                  <p className="c-heading -h2">{h.bigText}</p>
                </div>
              </div>

              <div className="c-cascade u-margin-3xl-top" aria-hidden="true">
                <div className="c-cascade_text fadeInText -white">
                  <span className="u-glyph" aria-hidden="true">🔹</span>
                  <FadeText className="c-text -body-medium u-margin-top-2xs">{h.smallText}</FadeText>
                </div>
                <div className="c-cascade_container" data-scroll data-scroll-css-progress data-scroll-offset="10%, 60%">
                  <div className="c-cascade_inner">
                    {h.cascade.map(([first, second], i) => (
                      <div className="c-cascade_item c-heading -h2" style={{ "--item-index": i } as CSSProperties} key={i}>
                        <span className="c-cascade_line">
                          <span className="c-cascade_word">{first}</span>
                        </span>
                        <span className="c-cascade_line">
                          <span className="c-cascade_word">{second}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="c-cascade_glyph u-glyph" aria-hidden="true">
                  <Mark />
                </p>
              </div>
            </div>
          </section>

          {/* ---------------- Featured story (black) ---------------- */}
          <FeaturedStory />

          {/* ---------------- AIBC products + security (white) ---------------- */}
          <ProductsAndSecurity />

          {/* ---------------- Expertises (red) ---------------- */}
          <section className="u-relative u-clipped u-padding-bottom-2xl" data-theme="red">
            <ThemeToggler offset="100%" />
            <SectionHeading
              title={[h.expertise.heading[0], h.expertise.heading[1]]}
              left={
                <>
                  <span className="u-glyph" aria-hidden="true">🔹</span>{h.expertise.left}
                </>
              }
              right={
                <>
                  {h.expertise.right}<span className="u-glyph" aria-hidden="true">🔹</span>
                </>
              }
            />

            {/* 01 — in-view shapes */}
            <div className="c-tool -inview" data-scroll data-scroll-offset="5%">
              <div className="o-container">
                <div className="c-tool_head">
                  <span className="c-tool_index">01</span>
                  <span className="c-tool_label">{h.expertise.cloud.title}</span>
                  <span className="c-tool_description">{h.expertise.cloud.description}</span>
                  <h3 className="c-tool_title c-heading -h2">{h.expertise.cloud.title}</h3>
                </div>
              </div>
              <div className="c-tool_playground" style={{ "--container-ratio": "7/5" } as CSSProperties}>
                {[
                  ["10%", "0.01", true],
                  ["30%", "0.1", false],
                  ["25%", "0.02", false],
                  ["45%", "0.05", false],
                  ["20%", "0.15", true],
                  ["60%", "0.05", false],
                ].map(([offset, speed, progress], i) => (
                  <div className={`c-tool_shape ${shapes[i]}`} data-scroll data-scroll-offset={offset as string} data-scroll-repeat key={i}>
                    <div
                      className="c-tool_shape_inner"
                      data-scroll
                      data-scroll-speed={speed as string}
                      {...(progress ? { "data-scroll-css-progress": true } : {})}
                    >
                      <Icon icon={`inview-0${i + 1}`} className="c-tool_shape_svg" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 02 — progress shapes */}
            <div className="c-tool -progress" data-scroll data-scroll-offset="5%">
              <div className="o-container">
                <div className="c-tool_head">
                  <span className="c-tool_index">02</span>
                  <span className="c-tool_label">{h.expertise.ai.title}</span>
                  <span className="c-tool_description">{h.expertise.ai.description}</span>
                  <h3 className="c-tool_title c-heading -h2">{h.expertise.ai.title}</h3>
                </div>
              </div>
              <div className="c-tool_playground" style={{ "--container-ratio": "12/5" } as CSSProperties}>
                {[-2, -1, 0, 1, 2].map((index, i) => (
                  <div className={`c-tool_shape ${shapes[i]}`} style={{ "--index": index } as CSSProperties} data-scroll data-scroll-css-progress key={i}>
                    <div className="c-tool_shape_inner">
                      <Icon icon={`progress-0${i + 1}`} className="c-tool_shape_svg" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 03 — parallax shapes */}
            <div className="c-tool -parallax" data-scroll data-scroll-offset="5%">
              <div className="o-container">
                <div className="c-tool_head">
                  <span className="c-tool_index">03</span>
                  <span className="c-tool_label">{h.expertise.automation.title}</span>
                  <span className="c-tool_description">{h.expertise.automation.description}</span>
                  <h3 className="c-tool_title c-heading -h2">{h.expertise.automation.title}</h3>
                </div>
              </div>
              <div className="c-tool_playground" style={{ "--container-ratio": "10/5" } as CSSProperties}>
                {["0.04", "0.2", "0.3", "0.15", "0.25"].map((speed, i) => (
                  <div className={`c-tool_shape ${shapes[i]}`} key={i}>
                    <div className="c-tool_shape_inner" data-scroll data-scroll-speed={speed}>
                      <Icon icon={`parallax-0${i + 1}`} className="c-tool_shape_svg" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ---------------- Méthode (black) ---------------- */}
          <section className="u-relative o-container" data-theme="black" id="methode">
            <ThemeToggler offset="100%" />
            <div data-scroll data-scroll-speed="-0.1">
              <SectionHeading title={[h.method.heading]} />
            </div>

            <div className="o-grid -col-2 -gutters">
              <div className="o-grid_item u-gc-2/3">
                <div className="u-max-w300 c-text -body-medium fadeInText -black">
                  <span className="u-glyph" aria-hidden="true">🔹</span>
                  <FadeText className="u-margin-top-sm">{h.method.description}</FadeText>
                </div>
              </div>
            </div>

            <div className="c-features-grid">
              <div className="c-features-grid_container">
                <div className="c-features-grid_inner">
                  <LinkCell area="-lenis" href="/consultation" label={h.method.linkConsult} icon={<Mark className="c-features-grid_logo -mark" />} />
                  <LinkCell
                    area="-locomotive"
                    href="/case-studies"
                    label={h.method.linkCases}
                    icon={<Icon icon="doc" className="c-features-grid_logo -doc" />}
                  />
                  <FeatureCell area="-scrollbar" index="01" {...h.method.items[0]} />
                  <FeatureCell area="-normalized" index="02" {...h.method.items[1]} />
                  <FeatureCell area="-sticky" index="03" {...h.method.items[2]} />
                  <FeatureCell
                    area="-io"
                    index="04"
                    {...h.method.items[3]}
                    extra={{ "data-scroll": true, "data-scroll-offset": "60%", "data-scroll-repeat": true }}
                  />
                  <FeatureCell area="-scroll-to" index="05" {...h.method.items[4]} extra={{ "data-scroll": true }} />
                  <div className="c-features-grid_cell -direction" data-scroll data-scroll-offset="10%">
                    <div className="c-features-grid_cell_ratio">
                      <div className="c-features-grid_cell_inner">
                        <span className="c-features-grid_index c-text -label-small">06</span>
                        <div className="c-features_direction_title">
                          <h3 className="c-features-grid_title c-heading -h3">{h.method.items[5].title}</h3>
                          <div className="c-heading -h3 c-features_direction_arrows">
                            <span>↓</span>
                            <span>↑</span>
                          </div>
                        </div>
                        <p className="c-features-grid_desc c-text -body-regular">{h.method.items[5].description}</p>
                      </div>
                    </div>
                  </div>
                  <FeatureCell area="-custom-easing" index="07" {...h.method.items[6]} />
                </div>
              </div>
            </div>
          </section>

          {/* ---------------- Secteurs (white) ---------------- */}
          <section className="u-relative u-padding-bottom-2xl" data-theme="white" id="secteurs">
            <ThemeToggler offset="100%" />
            <div className="c-sticky-heading" data-scroll data-scroll-offset="100%, 100%" data-scroll-css-progress>
              <div className="c-sticky-heading_inner o-container">
                <div className="c-sticky-heading_text">
                  <div className="c-sticky-heading_description fadeInText -white">
                    <div className="c-text -body-medium">
                      <span className="u-glyph" aria-hidden="true">🔹</span>
                      <FadeText className="u-margin-top-2xs">{h.sectors.description}</FadeText>
                    </div>
                  </div>
                  <h2 className="c-sticky-heading_title">{h.sectors.title}</h2>
                </div>
              </div>
            </div>
            <div className="o-container u-margin-top-sm">
              <List items={h.sectors.items.map((it, i) => ({ ...it, url: sectorUrls[i] }))} modifier="-showcase" link />
            </div>
          </section>

          {/* ---------------- News feed, Mastodon-style (sand) + technologies and figure (white) ---------------- */}
          <Feed />
          <TechAndFigure />

    </Shell>
  )
}
