"use client"

import { PageHero, Shell } from "@/components/landing/kit"
import { useT } from "@/components/landing/i18n"

export default function NotFoundPage() {
  const t = useT()
  const n = t.common.notFound
  return (
    <Shell>
      <PageHero
        variant="stack"
        lines={n.lines}
        eyebrow={n.eyebrow}
        description={n.text}
        actions={[
          { label: n.home, href: "/" },
          { label: n.apps, href: "/apps" },
        ]}
      />
    </Shell>
  )
}
