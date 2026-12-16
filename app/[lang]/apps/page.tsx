import type { Metadata } from "next"
import { notFound } from "next/navigation"
import AppsPage from "@/components/pages/apps"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"
import { PREFIXED_LANGS, type Lang } from "@/components/landing/i18n/paths"

// English / German version: /{lang}/apps
export const dynamicParams = false
export function generateStaticParams() {
  return PREFIXED_LANGS.map((lang) => ({ lang }))
}

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return pageMetadata("apps", lang as Lang)
}

export default async function Page({ params }: Props) {
  const { lang } = await params
  if (!(PREFIXED_LANGS as readonly string[]).includes(lang)) notFound()
  return (
    <>
      <JsonLd data={pageGraph("apps", lang as Lang)} />
      <AppsPage />
    </>
  )
}
