"use client"

/*
 * Behaviour of the homepage, ported from the Locomotive Scroll landing page
 * (packages/landing/assets/scripts in github.com/locomotivemtl/locomotive-scroll, MIT, © Locomotive Inc.):
 * smooth scroll + in-view detection (Locomotive Scroll v5), header theme switching,
 * fade-in text, masked footer lines, the rail marquee, hover text shuffle and footer scramble.
 */

import { useEffect } from "react"

type Cleanup = () => void

export function useLocoApp() {
  useEffect(() => {
    const html = document.documentElement
    const cleanups: Cleanup[] = []
    let cancelled = false
    const isMobile = window.matchMedia("(any-pointer:coarse)").matches

    html.classList.add("is-loading")
    html.setAttribute("data-header-theme", "red")

    // --vw / --vh used by the type scale
    const onResize = () => {
      html.style.setProperty("--vw", `${html.offsetWidth * 0.01}px`)
      html.style.setProperty("--vh", `${window.innerHeight * 0.01}px`)
    }
    onResize()
    html.style.setProperty("--vh-initial", `${window.innerHeight * 0.01}px`)
    window.addEventListener("resize", onResize)
    cleanups.push(() => window.removeEventListener("resize", onResize))

    let resizeTimer: ReturnType<typeof setTimeout>
    const onResizeEnd = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => window.dispatchEvent(new CustomEvent("loco.resizeEnd")), 200)
    }
    window.addEventListener("resize", onResizeEnd)
    cleanups.push(() => window.removeEventListener("resize", onResizeEnd))

    // Header theme follows the section under it
    const onHeaderTheme = (e: Event) => {
      const { target, way } = (e as CustomEvent).detail
      if (way === "enter") {
        const theme = (target?.parentNode as HTMLElement | null)?.getAttribute("data-theme")
        if (theme) html.setAttribute("data-header-theme", theme)
      }
    }
    window.addEventListener("changeHeaderTheme", onHeaderTheme)
    cleanups.push(() => window.removeEventListener("changeHeaderTheme", onHeaderTheme))

    if (history.scrollRestoration) {
      history.scrollRestoration = "manual"
      window.scrollTo(0, 0)
    }

    ;(async () => {
      const [{ default: LocomotiveScroll }, { default: gsap }, { SplitText }, { ScrambleTextPlugin }] = await Promise.all([
        import("locomotive-scroll"),
        import("gsap"),
        import("gsap/SplitText"),
        import("gsap/ScrambleTextPlugin"),
      ])
      if (cancelled) return
      gsap.registerPlugin(SplitText, ScrambleTextPlugin)

      // ---------- Rail (marquee that reacts to scroll velocity) ----------
      const rails = Array.from(document.querySelectorAll<HTMLElement>("[data-module-rail]")).map((el) =>
        createRail(el, gsap, isMobile),
      )
      cleanups.push(() => rails.forEach((r) => r.destroy()))

      // ---------- Smooth scroll ----------
      let lastProgress = 0
      const scroll = new LocomotiveScroll({
        scrollCallback: ({ velocity, direction, progress }: { velocity: number; direction: number; progress: number }) => {
          html.classList.toggle("is-scrolling-up", progress < lastProgress)
          lastProgress = progress
          rails.forEach((r) => r.onScroll(velocity, direction))
        },
      })
      cleanups.push(() => scroll.destroy())

      const onToggleRail = (e: Event) => {
        const { target, way } = (e as CustomEvent).detail
        rails.forEach((r) => r.el === target && (way === "enter" ? r.start() : r.stop()))
      }
      window.addEventListener("toggleRail", onToggleRail)
      cleanups.push(() => window.removeEventListener("toggleRail", onToggleRail))

      // ---------- Footer words scramble in ----------
      const onRandomize = (e: Event) => {
        const { target } = (e as CustomEvent).detail as { target: HTMLElement }
        target.querySelectorAll("p").forEach((word, i) => {
          // Footer entries may be links: scramble the link text, keep the link
          const el = word.querySelector("a") ?? word
          gsap.to(word, { opacity: 1, duration: 0, delay: 0.1 * i })
          gsap.to(el, { scrambleText: el.textContent ?? "", duration: 1.5, delay: 0.1 * i })
        })
      }
      window.addEventListener("randomize", onRandomize)
      cleanups.push(() => window.removeEventListener("randomize", onRandomize))

      // ---------- Hover shuffle ----------
      document.querySelectorAll<HTMLElement>("[data-module-hover-shuffle]").forEach((el) => {
        cleanups.push(hoverShuffle(el, gsap))
      })

      // Text splitting waits for the fonts, like the original
      await document.fonts.ready
      if (cancelled) return

      // ---------- Fade-in text (line by line colour sweep) ----------
      document.querySelectorAll<HTMLElement>("[data-module-fade-in-text]").forEach((el) => {
        cleanups.push(fadeInText(el, gsap, SplitText))
      })

      // ---------- Masked lines (footer headline) ----------
      document.querySelectorAll<HTMLElement>("[data-module-mask-lines]").forEach((el) => {
        cleanups.push(maskLines(el, gsap, SplitText))
      })

      rails.forEach((r) => r.repeatPattern())
    })()

    // Loading states drive the CSS intro animations
    const t1 = setTimeout(() => {
      html.classList.add("is-first-loaded", "is-loaded")
      html.classList.remove("is-loading")
    }, 100)
    const t2 = setTimeout(() => html.classList.add("is-ready"), 200)

    return () => {
      cancelled = true
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(resizeTimer)
      cleanups.reverse().forEach((fn) => fn())
      html.classList.remove("is-loading", "is-first-loaded", "is-loaded", "is-ready", "is-scrolling-up")
      html.removeAttribute("data-header-theme")
      ;["--vw", "--vh", "--vh-initial"].forEach((p) => html.style.removeProperty(p))
    }
  }, [])
}

/* eslint-disable @typescript-eslint/no-explicit-any */

function fadeInText(el: HTMLElement, gsap: any, SplitText: any): Cleanup {
  const style = getComputedStyle(el)
  const baseColor = style.getPropertyValue("--color-cta-fadein")
  const targetColor = style.getPropertyValue("--color")
  let progress = 0
  let metrics: { from: number; to: number }[] = []

  const computeMetrics = (split: any) => {
    const widths = split.lines.map((l: HTMLElement) => l.getBoundingClientRect().width)
    const total = widths.reduce((a: number, b: number) => a + b, 0)
    let acc = 0
    metrics = widths.map((w: number) => {
      const from = acc / total
      acc += w
      return { from, to: from + w / total }
    })
  }

  const computeProgress = () => {
    split.lines.forEach((line: HTMLElement, i: number) => {
      if (!metrics[i]) return
      const { from, to } = metrics[i]
      const p = gsap.utils.clamp(0, 1, gsap.utils.mapRange(from, to, 0, 1, progress))
      line.style.setProperty("--progress", `${p}`)
      const offset = 100
      const g3 = gsap.utils.mapRange(0, 1, -offset, 100 + offset, p)
      const g2 = Math.max(g3 - offset, 0)
      const g4 = Math.min(g3 + offset, 100)
      line.style.setProperty(
        "--background",
        `linear-gradient(to right, ${targetColor} 0%, ${targetColor} ${g2}%, ${targetColor} ${g3}%, ${baseColor} ${g4}%, ${baseColor} 100%)`,
      )
    })
  }

  const split = SplitText.create(el, {
    type: "lines",
    linesClass: "c-fadein-text_line",
    autoSplit: true,
    onSplit: (self: any) => {
      computeMetrics(self)
      requestAnimationFrame(() => split && computeProgress())
    },
  })
  computeMetrics(split)
  computeProgress()

  const onProgress = (e: Event) => {
    const { target, progress: p } = (e as CustomEvent).detail
    if (!el.contains(target) && el !== target) return
    progress = p
    computeProgress()
  }
  window.addEventListener("fadeinTextProgress", onProgress)
  return () => {
    window.removeEventListener("fadeinTextProgress", onProgress)
    split.revert()
  }
}

function maskLines(el: HTMLElement, gsap: any, SplitText: any): Cleanup {
  let metrics: { from: number; to: number }[] = []
  const compute = (split: any) => {
    metrics = split.lines.map((_: unknown, i: number, arr: unknown[]) => ({ from: i / arr.length, to: (i + 1) / arr.length }))
  }
  const split = SplitText.create(el, { type: "lines", tag: "span", autoSplit: true, onSplit: compute })
  compute(split)

  const onProgress = (e: Event) => {
    const { progress } = (e as CustomEvent).detail
    split.lines.forEach((line: HTMLElement, i: number) => {
      if (!metrics[i]) return
      const { from, to } = metrics[i]
      gsap.set(line, {
        x: gsap.utils.clamp(-25, 0, gsap.utils.mapRange(from, to, -25, 0, progress)),
        opacity: gsap.utils.clamp(0, 1, gsap.utils.mapRange(from, to, 0, 1, progress)),
      })
    })
  }
  window.addEventListener("progressEvent", onProgress)
  return () => {
    window.removeEventListener("progressEvent", onProgress)
    split.revert()
  }
}

const SHUFFLE_PATTERN = /\p{Extended_Pictographic}|\r|\n|./gu

function hoverShuffle(el: HTMLElement, gsap: any): Cleanup {
  let tl: any
  const shuffle = (chars: string[]) => {
    const a = [...chars]
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a.join("")
  }
  const targets = () =>
    el.dataset.hoverShuffle === "children"
      ? Array.from(el.querySelectorAll<HTMLElement>("[data-hover-shuffle-child]"))
      : [el]

  const shuffleText = (item: HTMLElement) => {
    if (item.children.length || !item.innerText) return
    const words = item.innerText.replace("\n", " \n ").split(" ")
    item.innerText = words.map((w) => shuffle([...w.matchAll(SHUFFLE_PATTERN)].map((m) => m[0]))).join(" ")
  }

  const restore = (ts: HTMLElement[]) =>
    ts.forEach((t) => {
      const label = t.getAttribute("aria-label")
      if (label) t.innerText = label
      t.removeAttribute("aria-label")
    })

  const onEnter = () => {
    const ts = targets()
    ts.forEach((t) => !t.getAttribute("aria-label") && t.setAttribute("aria-label", t.innerText))
    tl = gsap.timeline({ onComplete: () => restore(ts) })
    const steps = 4
    for (let i = 0; i < steps; i++) ts.forEach((t) => tl.add(() => shuffleText(t), (0.25 / steps) * i))
  }
  const onLeave = () => {
    tl?.kill()
    restore(targets())
  }
  el.addEventListener("mouseenter", onEnter)
  el.addEventListener("mouseleave", onLeave)
  return () => {
    el.removeEventListener("mouseenter", onEnter)
    el.removeEventListener("mouseleave", onLeave)
    onLeave()
  }
}

function createRail(el: HTMLElement, gsap: any, isMobile: boolean) {
  const container = el.querySelector<HTMLElement>('[data-rail="container"]')!
  const pattern = el.querySelector<HTMLElement>('[data-rail="pattern"]')!
  const glyphs = ["🔷", "🟥", "🔹", "🔴", "🔷", "🟥"]
  const railDirection = parseInt(el.dataset.railDirection || "1", 10)
  let current = 0
  let maxTranslate = container.offsetWidth
  let scrollDirection = 1
  let scrollVelocity = 0.1
  let prevCount: number | null = null
  let playing = false
  let items: HTMLElement[] = []
  let data: { left: number; width: number; translate: number }[] = []

  const update = () => {
    current = (current + 1 * scrollDirection * railDirection + scrollVelocity * scrollDirection * railDirection) % maxTranslate
    items.forEach((item, i) => {
      const right = data[i].left + data[i].width
      let t = 0
      if (current < -right) t = maxTranslate
      else if (current > maxTranslate - right) t = -maxTranslate
      data[i].translate = t
      item.style.transform = `translate3d(${t}px,0,0)`
    })
    container.style.transform = `translate3d(${current}px,0,0)`
  }

  const computeMetrics = (reset = false) => {
    if (reset) {
      items = Array.from(el.querySelectorAll<HTMLElement>("[data-rail-item]"))
      current = 0
      data = items.map((item) => {
        const { left, width } = item.getBoundingClientRect()
        return { left, width, translate: 0 }
      })
    } else {
      items.forEach((item, i) => {
        const { left, width } = item.getBoundingClientRect()
        data[i].left = left - current - data[i].translate
        data[i].width = width
      })
    }
  }

  const repeatPattern = () => {
    const w = pattern.offsetWidth
    if (!w) return
    const count = Math.ceil(window.innerWidth / w) + 1
    maxTranslate = count * w
    if (count === prevCount) return computeMetrics()
    prevCount = count
    container.querySelectorAll("[data-clone]").forEach((c) => c.remove())
    for (let i = 0; i < count - 1; i++) {
      const clone = pattern.cloneNode(true) as HTMLElement
      const glyph = clone.querySelector(".c-rail_glyph")
      if (glyph) glyph.textContent = glyphs[i % glyphs.length]
      clone.setAttribute("data-clone", "")
      clone.setAttribute("aria-hidden", "true")
      container.appendChild(clone)
    }
    requestAnimationFrame(() => computeMetrics(true))
  }

  window.addEventListener("loco.resizeEnd", repeatPattern)

  return {
    el,
    repeatPattern,
    onScroll(velocity: number, direction: number) {
      if (isMobile) return
      scrollDirection = (direction !== 0 ? direction : scrollDirection) * -1
      scrollVelocity = Math.round(Math.abs(velocity)) * 0.8
    },
    start() {
      if (playing) return
      playing = true
      gsap.ticker.add(update)
    },
    stop() {
      if (!playing) return
      playing = false
      gsap.ticker.remove(update)
    },
    destroy() {
      this.stop()
      window.removeEventListener("loco.resizeEnd", repeatPattern)
    },
  }
}
