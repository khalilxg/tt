"use client"

/*
 * AIBC homepage.
 * Layout, class names and scroll behaviour are ported from the Locomotive Scroll
 * landing page (packages/landing in github.com/locomotivemtl/locomotive-scroll, MIT, © Locomotive Inc.).
 * Colours are AIBC's: logo red #FF3131, white, black, and the logo blue #38B6FF as a small accent.
 */

import type { CSSProperties, ReactNode } from "react"
import { general, perks, tools, method, sectors, footerWords } from "./content"
import { useLocoApp } from "./use-loco-app"

const SPRITE = "/loco/sprite.svg"

function Icon({ icon, className = "" }: { icon: string; className?: string }) {
  return (
    <span className={`o-icon ${className}`}>
      <svg className={`svg-${icon}`} focusable="false" aria-hidden="true">
        <use href={`${SPRITE}#${icon}`} />
      </svg>
    </span>
  )
}

/** The boxed "I" of the AIBC logo, used where the original uses emoji glyphs. */
function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={`c-aibc-mark ${className}`} viewBox="0 0 76 170" aria-hidden="true" focusable="false">
      <use href={`${SPRITE}#aibc-mark`} />
    </svg>
  )
}

function Button({
  label,
  icon,
  href,
  stroke = false,
}: {
  label: string
  icon: string
  href: string
  stroke?: boolean
}) {
  return (
    <a className={`c-button ${stroke ? "-stroke" : ""}`} href={href}>
      {[0, 1].map((i) => (
        <span className="c-button_wrap" key={i} aria-hidden={i === 1 ? true : undefined}>
          <span className="c-button_inner">
            <Icon icon={icon} className="c-button_icon" />
            <span className="c-button_label">{label}</span>
          </span>
        </span>
      ))}
    </a>
  )
}

function ThemeToggler({ offset, hero = false }: { offset?: string; hero?: boolean }) {
  return (
    <div
      className={`c-header-theme-toggler ${hero ? "-hero" : ""}`}
      data-scroll
      data-scroll-repeat
      data-scroll-call="changeHeaderTheme"
      data-scroll-offset={offset}
      data-scroll-ignore-fold
    />
  )
}

function FadeText({
  children,
  className = "",
  offset = "0, 25%",
}: {
  children: ReactNode
  className?: string
  offset?: string
}) {
  return (
    <div
      role="group"
      className={className}
      data-module-fade-in-text
      data-scroll
      data-scroll-offset={offset}
      data-scroll-event-progress="fadeinTextProgress"
    >
      {children}
    </div>
  )
}

function SectionHeading({ title, left, right }: { title: [string, string?]; left?: ReactNode; right?: ReactNode }) {
  return (
    <h2 className="c-heading-serif -large c-section-heading u-padding-bottom-3xl u-padding-top-md">
      <span className="c-section-heading_line">
        <span className="c-section-heading_word">{title[0]}</span>
      </span>
      <span className="c-section-heading_line">
        <span className="c-section-heading_word">{title[1]}</span>
        {left && <span className="c-text -body-medium c-section-heading_label -left">{left}</span>}
        {right && <span className="c-text -body-medium c-section-heading_label -right">{right}</span>}
      </span>
    </h2>
  )
}

function List({
  items,
  modifier,
  link = false,
}: {
  items: { title: string; description: string; url?: string }[]
  modifier: string
  link?: boolean
}) {
  return (
    <div className={`c-list ${modifier}`} data-scroll>
      <ul className="c-list_inner">
        {items.map((item, index) => (
          <li className="c-list_item c-text -body-regular" style={{ "--index": index } as CSSProperties} key={item.title}>
            {link ? (
              <a
                className="c-list_item_inner u-hover-underline"
                href={item.url}
                data-module-hover-shuffle
                data-hover-shuffle="children"
              >
                <span className="c-list_title c-text -body-regular" data-hover-shuffle-child>
                  {item.title}
                </span>
                <span className="c-list_description c-text -body-regular" data-hover-shuffle-child>
                  {item.description}
                </span>
                <span className="c-list-anchor">↗</span>
              </a>
            ) : (
              <div className="c-list_item_inner">
                <p className="c-list_title c-text -body-regular">{item.title}</p>
                <p className="c-list_description c-text -body-regular">{item.description}</p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

function HeroTitle({ footer = false, as: Tag = "h1" }: { footer?: boolean; as?: "h1" | "p" }) {
  const mod = footer ? "-footer" : "-hero"
  const extra = footer ? { "data-scroll": true, "data-scroll-position": "end", "data-scroll-repeat": true } : {}
  return (
    <Tag className="c-hero_title c-heading -h1" {...extra}>
      <span className="c-hero_line" style={{ "--index": 0 } as CSSProperties}>
        <span className={`u-glyph c-hero_word ${mod}`} aria-hidden="true">
          <Mark className="-title" />
        </span>
      </span>
      <span className="c-hero_line" style={{ "--index": 1 } as CSSProperties}>
        <span className={`c-hero_word ${mod}`}>AIBC®</span>
      </span>
      <span className="c-hero_line" style={{ "--index": 2 } as CSSProperties}>
        <span className={`c-hero_word ${mod}`}>Digital</span>
      </span>
    </Tag>
  )
}

function HeroLinks() {
  return (
    <nav className="c-hero_nav">
      <ul className="c-hero_links">
        <li className="c-hero_links_item">
          <Button label="Demander une consultation" icon="arrow-right" href="/consultation" />
        </li>
        <li className="c-hero_links_item">
          <Button label="Voir les études de cas" icon="doc" href="/case-studies" stroke />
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
    <div className={`c-features-grid_cell ${area}`} {...extra}>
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
    <div className={`c-features-grid_cell ${area} -link`}>
      <div className="c-features-grid_cell_ratio">
        <a href={href} className="c-features-grid_link">
          <span className="u-screen-reader-text">{label}</span>
          <span className="c-features-grid_icon-container">
            <Icon icon="arrow-external" className="c-features-grid_icon" />
            <Icon icon="arrow-external" className="c-features-grid_icon" />
          </span>
        </a>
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
  useLocoApp()

  return (
    <div className="loco">
      <div className="c-preloader" />

      <div>
        {/* ---------------- Header ---------------- */}
        <header className="c-header">
          <div className="c-header_col">
            <a href="/" className="c-header_logo" aria-label="AIBC, accueil">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/aibc-logo-square.png" alt="AIBC" width={557} height={552} />
            </a>
            <p className="c-text -body-regular u-hidden-md">{general.tagline}</p>
          </div>
          <div className="c-header_col -center">
            <a className="c-text -body-regular u-hover-underline" href="/case-studies">
              <span data-module-hover-shuffle>Études de cas</span>
              <span className="u-external-icon">↗</span>
            </a>
          </div>
          <div className="c-header_col">
            <a className="c-text -body-regular u-hover-underline" href="/consultation">
              <span data-module-hover-shuffle>Consultation</span>
              <span className="u-external-icon">↗</span>
            </a>
            <p className="u-hidden-md">©{new Date().getFullYear()}</p>
          </div>
        </header>

        <main>
          {/* ---------------- Hero (red) ---------------- */}
          <section className="o-container u-relative" data-theme="red">
            <ThemeToggler hero />
            <div className="c-hero">
              <div className="c-hero_sticky">
                <div className="c-hero_main">
                  <div className="c-hero_heading">
                    <HeroTitle />
                    <div className="c-hero_description_container fadeInText -red">
                      <FadeText className="c-text -body-medium u-max-w440 c-hero_description" offset="10%,30%">
                        {general.description}
                      </FadeText>
                      <p className="c-hero_version c-text -body-medium u-clipped" data-scroll data-scroll-offset="25%">
                        <span className="u-glyph" aria-hidden="true">🔹</span>
                        <span>{general.locations}</span>
                      </p>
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
                    {perks.rail} ({new Date().getFullYear()})
                    <span className="c-rail_glyph" aria-hidden="true">🟥</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="o-container">
              <List items={perks.items} modifier="-perks" />

              <div className="o-grid -gutters -col-4@from-medium u-margin-top-xl u-margin-bottom-3xl">
                <div className="o-grid_item u-gc-2/5@from-medium">
                  <p className="c-heading -h2">{perks.bigText}</p>
                </div>
              </div>

              <div className="c-cascade u-margin-3xl-top" aria-hidden="true">
                <div className="c-cascade_text fadeInText -white">
                  <span className="u-glyph" aria-hidden="true">🔹</span>
                  <FadeText className="c-text -body-medium u-margin-top-2xs">{perks.smallText}</FadeText>
                </div>
                <div className="c-cascade_container" data-scroll data-scroll-css-progress data-scroll-offset="10%, 60%">
                  <div className="c-cascade_inner">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div className="c-cascade_item c-heading -h2" style={{ "--item-index": i } as CSSProperties} key={i}>
                        <span className="c-cascade_line">
                          <span className="c-cascade_word">AIBC®</span>
                        </span>
                        <span className="c-cascade_line">
                          <span className="c-cascade_word">Digital</span>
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

          {/* ---------------- Expertises (red) ---------------- */}
          <section className="u-relative u-clipped u-padding-bottom-2xl" data-theme="red">
            <ThemeToggler offset="100%" />
            <SectionHeading
              title={["Nos", "Expertises"]}
              left={
                <>
                  <span className="u-glyph" aria-hidden="true">🔹</span>Sécurisé
                </>
              }
              right={
                <>
                  Sur mesure<span className="u-glyph" aria-hidden="true">🔹</span>
                </>
              }
            />

            {/* 01 — in-view shapes */}
            <div className="c-tool -inview" data-scroll data-scroll-offset="5%">
              <div className="o-container">
                <div className="c-tool_head">
                  <span className="c-tool_index">01</span>
                  <span className="c-tool_label">{tools.cloud.title}</span>
                  <span className="c-tool_description">{tools.cloud.description}</span>
                  <h3 className="c-tool_title c-heading -h2">{tools.cloud.title}</h3>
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
                  <span className="c-tool_label">{tools.ai.title}</span>
                  <span className="c-tool_description">{tools.ai.description}</span>
                  <h3 className="c-tool_title c-heading -h2">{tools.ai.title}</h3>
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
                  <span className="c-tool_label">{tools.automation.title}</span>
                  <span className="c-tool_description">{tools.automation.description}</span>
                  <h3 className="c-tool_title c-heading -h2">{tools.automation.title}</h3>
                </div>
              </div>
              <div className="c-tool_playground" style={{ "--container-ratio": "10/5" } as CSSProperties}>
                {["0.04", "0.2", "0.3", "0.15", "0.25"].map((speed, i) => (
                  <div className={`c-tool_shape ${shapes[i]}`} key={i}>
                    <div className="c-tool_shape_inner" data-scroll data-scroll-speed={speed} data-scroll-enable-touch-speed>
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
              <SectionHeading title={["Méthode"]} />
            </div>

            <div className="o-grid -col-2 -gutters">
              <div className="o-grid_item u-gc-2/3">
                <div className="u-max-w300 c-text -body-medium fadeInText -black">
                  <span className="u-glyph" aria-hidden="true">🔹</span>
                  <FadeText className="u-margin-top-sm">{method.description}</FadeText>
                </div>
              </div>
            </div>

            <div className="c-features-grid">
              <div className="c-features-grid_container">
                <div className="c-features-grid_inner">
                  <LinkCell area="-lenis" href="/consultation" label="Consultation" icon={<Mark className="c-features-grid_logo -mark" />} />
                  <LinkCell
                    area="-locomotive"
                    href="/case-studies"
                    label="Études de cas"
                    icon={<Icon icon="doc" className="c-features-grid_logo -doc" />}
                  />
                  <FeatureCell area="-scrollbar" index="01" {...method.audit} />
                  <FeatureCell area="-normalized" index="02" {...method.architecture} />
                  <FeatureCell area="-sticky" index="03" {...method.security} />
                  <FeatureCell
                    area="-io"
                    index="04"
                    {...method.demos}
                    extra={{ "data-scroll": true, "data-scroll-offset": "60%", "data-scroll-repeat": true }}
                  />
                  <FeatureCell area="-scroll-to" index="05" {...method.rollout} extra={{ "data-scroll": true }} />
                  <div className="c-features-grid_cell -direction">
                    <div className="c-features-grid_cell_ratio">
                      <div className="c-features-grid_cell_inner">
                        <span className="c-features-grid_index c-text -label-small">06</span>
                        <div className="c-features_direction_title">
                          <h3 className="c-features-grid_title c-heading -h3">{method.iterations.title}</h3>
                          <div className="c-heading -h3 c-features_direction_arrows">
                            <span>↓</span>
                            <span>↑</span>
                          </div>
                        </div>
                        <p className="c-features-grid_desc c-text -body-regular">{method.iterations.description}</p>
                      </div>
                    </div>
                  </div>
                  <FeatureCell area="-custom-easing" index="07" {...method.handover} />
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
                      <FadeText className="u-margin-top-2xs">{sectors.description}</FadeText>
                    </div>
                  </div>
                  <h2 className="c-sticky-heading_title">{sectors.title}</h2>
                </div>
              </div>
            </div>
            <div className="o-container u-margin-top-sm">
              <List items={sectors.items} modifier="-showcase" link />
            </div>
          </section>

          {/* ---------------- Footer (red) ---------------- */}
          <footer className="u-relative c-footer o-container u-padding-top-sm" data-theme="red">
            <ThemeToggler offset="100%" />

            <div aria-hidden className="c-footer_attributes o-grid -cols">
              {footerWords.map((col, i) => (
                <div data-scroll data-scroll-position="end" data-scroll-call="randomize" key={i}>
                  {col.map((w, j) => (
                    <p key={j}>{w}</p>
                  ))}
                </div>
              ))}
            </div>

            <div className="o-grid -cols u-padding-top-lg">
              <h2
                data-module-mask-lines
                data-scroll
                data-scroll-event-progress="progressEvent"
                data-scroll-position="start, end"
                data-scroll-offset="100px, 75%"
                className="c-footer_thanks c-hero_title c-heading -h1"
              >
                Parlons de votre transformation digitale.
              </h2>
            </div>

            <div className="c-hero_main -footer u-padding-bottom-lg">
              <div className="c-hero_heading">
                <HeroTitle footer as="p" />
                <p className="c-text -body-regular c-footer_website" data-scroll data-scroll-position="end" data-scroll-repeat>
                  Écrivez-nous :{" "}
                  <a className="u-hover-underline" href={`mailto:${general.email}`} data-module-hover-shuffle>
                    {general.email}
                  </a>
                </p>
              </div>
              <nav className="c-hero_nav">
                <ul className="c-hero_links">
                  <li className="c-hero_links_item">
                    <Button label="Demander une consultation" icon="arrow-right" href="/consultation" />
                  </li>
                  <li className="c-hero_links_item">
                    <Button label="Nous écrire" icon="mail" href={`mailto:${general.email}`} stroke />
                  </li>
                </ul>
              </nav>
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}
