"use client"

/*
 * Shared building blocks for every AIBC page.
 * Markup and class names follow the Locomotive Scroll landing page
 * (packages/landing in github.com/locomotivemtl/locomotive-scroll, MIT, © Locomotive Inc.).
 */

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { general, links, navHrefs } from "./content"
import { useLocoApp } from "./use-loco-app"
import { LangSwitch, useLang, useT } from "./i18n"
import type { AppCategorySlug } from "./apps"

const SPRITE = "/loco/sprite.svg"
const year = new Date().getFullYear()

export type Theme = "red" | "white" | "black"

/* ---------------------------------------------------------------- primitives */

export function Icon({ icon, className = "" }: { icon: string; className?: string }) {
  return (
    <span className={`o-icon ${className}`}>
      <svg className={`svg-${icon}`} focusable="false" aria-hidden="true">
        <use href={`${SPRITE}#${icon}`} />
      </svg>
    </span>
  )
}

/** The boxed "I" of the AIBC logo, used where the original uses emoji glyphs. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={`c-aibc-mark ${className}`} viewBox="0 0 76 170" aria-hidden="true" focusable="false">
      <use href={`${SPRITE}#aibc-mark`} />
    </svg>
  )
}

function ButtonInner({ label, icon }: { label: string; icon: string }) {
  return (
    <>
      {[0, 1].map((i) => (
        <span className="c-button_wrap" key={i} aria-hidden={i === 1 ? true : undefined}>
          <span className="c-button_inner">
            <Icon icon={icon} className="c-button_icon" />
            <span className="c-button_label">{label}</span>
          </span>
        </span>
      ))}
    </>
  )
}

export function Button({
  label,
  icon = "arrow-right",
  href,
  stroke = false,
  type,
  onClick,
}: {
  label: string
  icon?: string
  href?: string
  stroke?: boolean
  type?: "submit" | "button"
  onClick?: () => void
}) {
  const cls = `c-button ${stroke ? "-stroke" : ""}`
  if (!href) {
    return (
      <button className={cls} type={type ?? "button"} onClick={onClick}>
        <ButtonInner label={label} icon={icon} />
      </button>
    )
  }
  const external = href.startsWith("mailto:") || href.startsWith("http")
  const newTab = href.startsWith("http")
  return external ? (
    <a className={cls} href={href} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      <ButtonInner label={label} icon={icon} />
    </a>
  ) : (
    <Link className={cls} href={href}>
      <ButtonInner label={label} icon={icon} />
    </Link>
  )
}

/** Tells the header which colour to take while this section is under it. Place as first child of a themed section. */
export function ThemeToggler({ offset = "100%", hero = false }: { offset?: string; hero?: boolean }) {
  return (
    <div
      className={`c-header-theme-toggler ${hero ? "-hero" : ""}`}
      data-scroll
      data-scroll-repeat
      data-scroll-call="changeHeaderTheme"
      data-scroll-offset={hero ? undefined : offset}
      data-scroll-ignore-fold
    />
  )
}

/** Paragraph whose lines fill with colour as you scroll. Wrap in an element with `fadeInText -{theme}`. */
export function FadeText({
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

export function SectionHeading({
  title,
  left,
  right,
  as: Tag = "h2",
}: {
  title: [string, string?]
  left?: ReactNode
  right?: ReactNode
  as?: "h2" | "p"
}) {
  return (
    <Tag className="c-heading-serif -large c-section-heading u-padding-bottom-3xl u-padding-top-md">
      <span className="c-section-heading_line">
        <span className="c-section-heading_word">{title[0]}</span>
      </span>
      <span className="c-section-heading_line">
        <span className="c-section-heading_word">{title[1]}</span>
        {left && <span className="c-text -body-medium c-section-heading_label -left">{left}</span>}
        {right && <span className="c-text -body-medium c-section-heading_label -right">{right}</span>}
      </span>
    </Tag>
  )
}

export function Glyph() {
  return (
    <span className="u-glyph" aria-hidden="true">
      🔹
    </span>
  )
}

export function List({
  items,
  modifier = "-perks",
  link = false,
}: {
  items: { title: string; description: string; url?: string }[]
  modifier?: string
  link?: boolean
}) {
  return (
    <div className={`c-list ${modifier}`} data-scroll>
      <ul className="c-list_inner">
        {items.map((item, index) => (
          <li className="c-list_item c-text -body-regular" style={{ "--index": index } as CSSProperties} key={item.title}>
            {link && item.url ? (
              <Link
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
              </Link>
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

export function HeroTitle({
  lines = ["AIBC®", "Digital"],
  footer = false,
  as: Tag = "h1",
}: {
  lines?: string[]
  footer?: boolean
  as?: "h1" | "p"
}) {
  const mod = footer ? "-footer" : "-hero"
  const extra = footer ? { "data-scroll": true, "data-scroll-position": "end", "data-scroll-repeat": true } : {}
  return (
    <Tag className="c-hero_title c-heading -h1" {...extra}>
      <span className="c-hero_line" style={{ "--index": 0 } as CSSProperties}>
        <span className={`u-glyph c-hero_word ${mod}`} aria-hidden="true">
          <Mark className="-title" />
        </span>
      </span>
      {lines.map((line, i) => (
        <span className="c-hero_line" style={{ "--index": i + 1 } as CSSProperties} key={i}>
          <span className={`c-hero_word ${mod}`}>{line}</span>
        </span>
      ))}
    </Tag>
  )
}

export function Rail({ text, glyph = "🟥" }: { text: string; glyph?: string }) {
  return (
    <div
      className="c-rail"
      data-module-rail
      data-rail-direction="-1"
      data-scroll
      data-scroll-call="toggleRail"
      data-scroll-repeat
    >
      <div className="c-rail_inner" data-rail="container" aria-hidden="true">
        <div data-rail="pattern">
          <p className="c-rail_item" data-rail-item>
            {text}
            <span className="c-rail_glyph" aria-hidden="true">
              {glyph}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

/** Huge word that slides sideways while the section is pinned. */
export function StickyHeading({ title, description, as: Tag = "h2" }: { title: string; description: string; as?: "h2" | "p" }) {
  return (
    <div className="c-sticky-heading" data-scroll data-scroll-offset="100%, 100%" data-scroll-css-progress>
      <div className="c-sticky-heading_inner o-container">
        <div className="c-sticky-heading_text">
          <div className="c-sticky-heading_description fadeInText -white">
            <div className="c-text -body-medium">
              <Glyph />
              <FadeText className="u-margin-top-2xs">{description}</FadeText>
            </div>
          </div>
          <Tag className="c-sticky-heading_title">{title}</Tag>
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- page blocks */

export function Section({
  theme,
  children,
  className = "",
  id,
  container = true,
}: {
  theme: Theme
  children: ReactNode
  className?: string
  id?: string
  container?: boolean
}) {
  return (
    <section className={`u-relative ${container ? "o-container" : ""} ${className}`} data-theme={theme} id={id}>
      <ThemeToggler />
      {children}
    </section>
  )
}

/** Red full-height opening screen, same layout as the homepage hero. */
export function PageHero({
  lines,
  eyebrow,
  lead,
  description,
  actions,
  variant = "split",
}: {
  variant?: "split" | "mirror" | "stack"
  lines: string[]
  eyebrow: string
  lead?: string
  description: ReactNode
  actions?: { label: string; href: string; icon?: string }[]
}) {
  return (
    <section className="o-container u-relative" data-theme="red">
      <ThemeToggler hero />
      <div className="c-hero">
        <div className="c-hero_sticky">
          <div className={`c-hero_main -${variant}`}>
            <div className="c-hero_heading">
              <HeroTitle lines={lines} />
              <div className="c-hero_description_container fadeInText -red">
                <div className="c-page-lead">
                  {lead && <p className="c-text -body-medium">{lead}</p>}
                  <FadeText className={`c-text -body-medium u-max-w440 c-hero_description ${lead ? "u-margin-top-2xs" : ""}`} offset="10%,30%">
                    {description}
                  </FadeText>
                </div>
                <p className="c-hero_version c-text -body-medium u-clipped" data-scroll data-scroll-offset="25%">
                  <span className="u-glyph" aria-hidden="true">
                    🔹
                  </span>
                  <span>{eyebrow}</span>
                </p>
              </div>
            </div>
            {actions && actions.length > 0 && (
              <nav className="c-hero_nav" aria-label="Actions">
                <ul className="c-hero_links">
                  {actions.map((a, i) => (
                    <li className="c-hero_links_item" key={a.label}>
                      <Button label={a.label} href={a.href} icon={a.icon ?? (i === 0 ? "arrow-right" : "doc")} stroke={i > 0} />
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Label in the first column, heading + text across the rest, on an animated rule. */
export function Block({
  label,
  title,
  paragraphs = [],
  children,
  half = false,
  theme = "white",
}: {
  label: string
  title?: string
  paragraphs?: string[]
  children?: ReactNode
  half?: boolean
  theme?: Theme
}) {
  return (
    <div className={`c-block ${half ? "-half" : ""}`} data-scroll data-scroll-offset="10%">
      <p className="c-block_label c-text -body-regular">
        <span className="u-glyph" aria-hidden="true">
          🔹
        </span>{" "}
        {label}
      </p>
      <div className="c-block_body">
        {title && <h2 className="c-heading -h2">{title}</h2>}
        {paragraphs.length > 0 && (
          <div className={`c-block_paragraphs fadeInText -${theme}`}>
            {paragraphs.map((p, i) => (
              <FadeText className="c-text -body-medium" key={i} offset="0, 35%">
                {p}
              </FadeText>
            ))}
          </div>
        )}
        {children}
      </div>
    </div>
  )
}

export function Steps({
  items,
  numbered = true,
}: {
  items: { title: string; text: string }[]
  numbered?: boolean
}) {
  return (
    <div className="c-steps" data-scroll data-scroll-offset="10%" style={{ "--steps": items.length } as CSSProperties}>
      {items.map((item, i) => (
        <div className="c-steps_item" style={{ "--index": i } as CSSProperties} key={item.title}>
          <span className="c-steps_index c-text -label-small">
            <span>{numbered ? String(i + 1).padStart(2, "0") : "↳"}</span>
            <span aria-hidden="true">●</span>
          </span>
          <h3 className="c-steps_title c-heading -h3">{item.title}</h3>
          <p className="c-text -body-regular">{item.text}</p>
        </div>
      ))}
    </div>
  )
}

const MEDIA_WIDTHS = [640, 1080, 1600, 2200]

/** Smaller files for phones: photo CDNs that accept a width parameter get a srcset. */
function responsiveSrc(src: string) {
  if (!/images\.(unsplash|pexels)\.com/.test(src) || !/[?&]w=\d+/.test(src)) return { src }
  const at = (w: number) => src.replace(/([?&]w=)\d+/, `$1${w}`)
  return { src: at(1600), srcSet: MEDIA_WIDTHS.map((w) => `${at(w)} ${w}w`).join(", ") }
}

/**
 * Image in a frame; the picture drifts inside it while scrolling (laptops).
 * The picture is made taller than the frame by exactly its parallax travel
 * (speed × screen height), so no gap ever shows at the edges.
 */
export function Media({
  src,
  alt,
  ratio = "4 / 3",
  caption,
  speed = "-0.06",
  natural = false,
  sizes = "(min-width: 1000px) 50vw, 100vw",
}: {
  src: string
  alt: string
  ratio?: string
  caption?: ReactNode
  speed?: string
  /** Show the photo in its own colours (no grey + red wash), e.g. for images that are already on-brand. */
  natural?: boolean
  sizes?: string
}) {
  const ref = useRef<HTMLImageElement>(null)
  const [state, setState] = useState<"loading" | "loaded" | "broken">("loading")

  // Covers images that finished loading before React attached its handlers
  useEffect(() => {
    const img = ref.current
    if (img?.complete) setState(img.naturalWidth ? "loaded" : "broken")
  }, [])

  const travel = Math.abs(parseFloat(speed)) || 0
  const wide = /16 \/ 7|21 \/ 9/.test(ratio)
  const img = responsiveSrc(src)

  return (
    <figure
      className={`c-media ${natural ? "-natural" : ""} ${state === "loaded" ? "-loaded" : ""} ${state === "broken" ? "-broken" : ""}`}
      style={{ "--ratio": ratio, "--parallax": travel } as CSSProperties}
      data-scroll
      data-scroll-offset="10%"
    >
      <div className="c-media_inner" data-scroll data-scroll-speed={speed}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={ref}
          {...img}
          sizes={img.srcSet ? (wide ? "100vw" : sizes) : undefined}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setState("loaded")}
          onError={() => setState("broken")}
        />
      </div>
      {caption && <figcaption className="c-media_caption c-text -body-regular">{caption}</figcaption>}
    </figure>
  )
}

/** Numbered head (index · label · description · big title) like the homepage "Expertises" blocks. */
export function ToolHead({
  index,
  label,
  description,
  title,
}: {
  index: string
  label: string
  description: string
  title: string
}) {
  return (
    <div className="c-tool -flat" data-scroll data-scroll-offset="5%">
      <div className="c-tool_head">
        <span className="c-tool_index">{index}</span>
        <span className="c-tool_label">{label}</span>
        <span className="c-tool_description">{description}</span>
        <h2 className="c-tool_title c-heading -h2">{title}</h2>
      </div>
    </div>
  )
}

export function Lines({ items }: { items: string[] }) {
  return (
    <ul className="c-lines c-text -body-regular">
      {items.map((it) => (
        <li key={it}>{it}</li>
      ))}
    </ul>
  )
}

export function Chips({ items }: { items: string[] }) {
  return (
    <div className="c-chips c-text">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  )
}

/* ---------------------------------------------------------------- header / footer / shell */

export function Header() {
  const t = useT()
  const nav = navHrefs.map((href, i) => ({ href, label: t.common.nav[i] }))
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const current = (href: string) => (pathname === href ? "page" : undefined)

  return (
    <>
      <header className="c-header">
        <div className="c-header_col">
          <Link href="/" className="c-header_logo" aria-label="AIBC, accueil">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/aibc-logo-square.png" alt="AIBC" width={557} height={552} />
          </Link>
          <p className="c-text -body-regular u-hidden-md">{t.common.tagline}</p>
        </div>
        <div className="c-header_col -center">
          <nav className="c-nav" aria-label="Navigation principale">
            {nav.map((item) => (
              <Link
                key={item.href}
                className="c-text -body-regular u-hover-underline"
                href={item.href}
                aria-current={current(item.href)}
              >
                <span data-module-hover-shuffle>{item.label}</span>
              </Link>
            ))}
          </nav>
          <button className="c-menu-toggle c-text -body-regular" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(true)}>
            {t.common.menu}
          </button>
        </div>
        <div className="c-header_col">
          <Link className="c-text -body-regular u-hover-underline" href="/consultation" aria-current={current("/consultation")}>
            <span data-module-hover-shuffle>{t.common.consultation}</span>
            <span className="u-external-icon">↗</span>
          </Link>
          <LangSwitch className="u-hidden-md" />
          <p className="u-hidden-md">©{year}</p>
        </div>
      </header>

      <div id="site-menu" className={`c-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="c-menu_head c-text -body-regular">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/aibc-logo-square.png" alt="" width={36} height={36} />
          <button className="c-menu-toggle c-text -body-regular" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {t.common.close} ✕
          </button>
        </div>
        <nav className="c-menu_links" aria-label="Menu">
          {[{ label: t.common.home, href: "/" }, ...nav, { label: t.common.consultation, href: "/consultation" }].map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ "--index": i } as CSSProperties}
              aria-current={current(item.href)}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="c-menu_foot">
          <a className="c-text -body-medium" href={`mailto:${general.email}`} tabIndex={open ? 0 : -1}>
            {general.email}
          </a>
          <LangSwitch className="-large" tabIndex={open ? 0 : -1} />
          <div className="c-menu_social c-text -body-regular">
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
              LinkedIn ↗
            </a>
            <a href={links.morched} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
              Morched ↗
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

const FOOTER_COLUMNS: (AppCategorySlug | "server" | "all")[][] = [
  ["erp", "ecommerce", "crm"],
  ["ai", "automation", "analytics"],
  ["collaboration", "learning", "websites"],
  ["security", "server", "all"],
]

export function Footer({ thanks }: { thanks?: string }) {
  const t = useT()
  thanks = thanks ?? t.common.thanks
  return (
    <footer className="u-relative c-footer o-container u-padding-top-sm" data-theme="red">
      <ThemeToggler />

      <nav className="c-footer_attributes o-grid -cols" aria-label={t.apps.catalog.label}>
        {FOOTER_COLUMNS.map((col, i) => (
          <div data-scroll data-scroll-position="end" data-scroll-call="randomize" key={i}>
            {col.map((slug) => {
              const href = slug === "all" ? "/apps" : slug === "server" ? "/apps#serveur" : `/apps/${slug}`
              const label = slug === "all" ? t.apps.category.ctaAll : slug === "server" ? t.apps.server.label : t.apps.cats[slug].title
              return (
                <p key={slug}>
                  <Link className="u-hover-underline" href={href}>
                    {label}
                  </Link>
                </p>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="o-grid -cols u-padding-top-lg">
        <p
          data-module-mask-lines
          data-scroll
          data-scroll-event-progress="progressEvent"
          data-scroll-position="start, end"
          data-scroll-offset="100px, 75%"
          className="c-footer_thanks c-hero_title c-heading -h1"
        >
          {thanks}
        </p>
      </div>

      <div className="c-hero_main -footer u-padding-bottom-lg">
        <div className="c-hero_heading">
          <HeroTitle footer as="p" />
          <p className="c-text -body-regular c-footer_website" data-scroll data-scroll-position="end" data-scroll-repeat>
            {t.common.writeUs}{" "}
            <a className="u-hover-underline" href={`mailto:${general.email}`} data-module-hover-shuffle>
              {general.email}
            </a>
            <br />
            {t.common.locations}
          </p>
          <p className="c-text -body-regular c-footer_social" data-scroll data-scroll-position="end" data-scroll-repeat>
            <span className="c-footer_social_label">{t.common.follow}</span>
            <a className="u-hover-underline" href={links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a className="u-hover-underline" href={links.morched} target="_blank" rel="noopener noreferrer">
              legale.morched.tn ↗
            </a>
            <a className="u-hover-underline" href={links.morchedFacebook} target="_blank" rel="noopener noreferrer">
              {t.products.facebook} ↗
            </a>
          </p>
        </div>
        <nav className="c-hero_nav" aria-label="Contact">
          <ul className="c-hero_links">
            <li className="c-hero_links_item">
              <Button label={t.common.ctaConsult} icon="arrow-right" href="/consultation" />
            </li>
            <li className="c-hero_links_item">
              <Button label={t.common.ctaWrite} icon="mail" href={`mailto:${general.email}`} stroke />
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}

type ShellProps = { children: ReactNode; footer?: { thanks?: string } }

/**
 * Wraps a page: loader, header, smooth scroll, footer.
 * The page is rebuilt when the language changes, because the scroll effects split text into lines.
 */
export function Shell(props: ShellProps) {
  const { lang } = useLang()
  return <ShellInner key={lang} {...props} />
}

function ShellInner({ children, footer }: ShellProps) {
  useLocoApp()
  return (
    <div className="loco">
      <div className="c-preloader" />
      <Header />
      <main>
        {children}
        <Footer {...footer} />
      </main>
    </div>
  )
}

/* ---------------------------------------------------------------- layout variants for inner pages */

const SHAPES = ["-first", "-second", "-third", "-fourth", "-fifth", "-sixth"]

/** Red band with the moving shapes from the homepage "Expertises" section. */
export function ShapesBand({
  kind,
  index,
  label,
  description,
  title,
  children,
}: {
  kind: "inview" | "progress" | "parallax"
  index: string
  label: string
  description: string
  title: string
  children?: ReactNode
}) {
  return (
    <section className="u-relative u-clipped u-padding-bottom-xl" data-theme="red">
      <ThemeToggler />
      <div className={`c-tool -${kind}`} data-scroll data-scroll-offset="5%">
        <div className="o-container">
          <div className="c-tool_head">
            <span className="c-tool_index">{index}</span>
            <span className="c-tool_label">{label}</span>
            <span className="c-tool_description">{description}</span>
            <h2 className="c-tool_title c-heading -h2">{title}</h2>
          </div>
        </div>
        {kind === "inview" && (
          <div className="c-tool_playground" style={{ "--container-ratio": "7/5" } as CSSProperties}>
            {[
              ["10%", "0.01", true],
              ["30%", "0.1", false],
              ["25%", "0.02", false],
              ["45%", "0.05", false],
              ["20%", "0.15", true],
              ["60%", "0.05", false],
            ].map(([offset, speed, progress], i) => (
              <div className={`c-tool_shape ${SHAPES[i]}`} data-scroll data-scroll-offset={offset as string} data-scroll-repeat key={i}>
                <div className="c-tool_shape_inner" data-scroll data-scroll-speed={speed as string} {...(progress ? { "data-scroll-css-progress": true } : {})}>
                  <Icon icon={`inview-0${i + 1}`} className="c-tool_shape_svg" />
                </div>
              </div>
            ))}
          </div>
        )}
        {kind === "progress" && (
          <div className="c-tool_playground" style={{ "--container-ratio": "12/5" } as CSSProperties}>
            {[-2, -1, 0, 1, 2].map((n, i) => (
              <div className={`c-tool_shape ${SHAPES[i]}`} style={{ "--index": n } as CSSProperties} data-scroll data-scroll-css-progress key={i}>
                <div className="c-tool_shape_inner">
                  <Icon icon={`progress-0${i + 1}`} className="c-tool_shape_svg" />
                </div>
              </div>
            ))}
          </div>
        )}
        {kind === "parallax" && (
          <div className="c-tool_playground" style={{ "--container-ratio": "10/5" } as CSSProperties}>
            {["0.04", "0.2", "0.3", "0.15", "0.25"].map((speed, i) => (
              <div className={`c-tool_shape ${SHAPES[i]}`} key={i}>
                <div className="c-tool_shape_inner" data-scroll data-scroll-speed={speed}>
                  <Icon icon={`parallax-0${i + 1}`} className="c-tool_shape_svg" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {children && <div className="o-container c-band_body">{children}</div>}
    </section>
  )
}

/** Large numbered rows: big index, title, text. */
export function Rows({ items }: { items: { title: string; text?: string; description?: string }[] }) {
  return (
    <ol className="c-rows" data-scroll data-scroll-offset="10%">
      {items.map((it, i) => (
        <li className="c-rows_item" style={{ "--index": i } as CSSProperties} key={it.title}>
          <span className="c-rows_index c-heading-serif -medium">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="c-rows_title c-heading -h2">{it.title}</h3>
          <p className="c-rows_text c-text -body-medium">{it.text ?? it.description}</p>
        </li>
      ))}
    </ol>
  )
}

/** Sticky heading on the left, steps scrolling past on the right. */
export function Timeline({ label, title, items }: { label: string; title: string; items: { title: string; text: string }[] }) {
  return (
    <div className="c-timeline">
      <div className="c-timeline_aside">
        <p className="c-text -body-regular">
          <Glyph /> {label}
        </p>
        <h2 className="c-heading -h2 u-margin-top-sm">{title}</h2>
      </div>
      <ol className="c-timeline_list">
        {items.map((it, i) => (
          <li className="c-timeline_item" data-scroll data-scroll-offset="15%" key={it.title}>
            <span className="c-timeline_index c-heading-serif -medium">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="c-heading -h3">{it.title}</h3>
              <p className="c-text -body-medium u-margin-top-2xs">{it.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** AIBC's own product, Morched (legale.morched.tn). `compact` = one block for inner pages. */
export function MorchedShowcase({ compact = false }: { compact?: boolean }) {
  const t = useT()
  const p = t.products
  const actions = (
    <ul className="c-hero_links c-morched_actions">
      <li className="c-hero_links_item">
        <Button label={p.cta} href={links.morched} icon="arrow-external" />
      </li>
      <li className="c-hero_links_item">
        <Button label={p.facebook} href={links.morchedFacebook} icon="arrow-external" stroke />
      </li>
    </ul>
  )
  if (compact) {
    return (
      <Block label={p.label} title={`${p.name} · ${p.tagline}`} paragraphs={[p.aiNote]}>
        {actions}
      </Block>
    )
  }
  return (
    <section className="u-relative u-padding-bottom-2xl c-morched" data-theme="red" id="produits">
      <ThemeToggler />
      <div className="o-container">
        <SectionHeading title={[p.heading[0], p.heading[1]]} left={p.left} right={p.right} />
        <div className="c-morched_grid">
          <div className="c-morched_main">
            <p className="c-text -body-regular">
              <Glyph /> legale.morched.tn
            </p>
            <h3 className="c-morched_name c-heading -h1">{p.name}</h3>
            <p className="c-heading -h3 c-morched_tagline">{p.tagline}</p>
            <p className="c-morched_ar" lang="ar" dir="rtl">
              {p.taglineAr}
            </p>
          </div>
          <div className="c-morched_side">
            <p className="c-text -body-medium">{p.description}</p>
            <Rows items={p.features} />
            <p className="c-text -body-regular c-morched_disclaimer">{p.disclaimer}</p>
            {actions}
          </div>
        </div>
      </div>
    </section>
  )
}
