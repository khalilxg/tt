import type { Metadata } from "next"
import { notFound } from "next/navigation"
import SectorPage from "@/components/pages/sector"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"
import { PREFIXED_LANGS, type Lang } from "@/components/landing/i18n/paths"
import { sectors, type SectorSlug as SlugType } from "@/components/landing/sectors"

export const dynamicParams = false
const SLUGS: readonly string[] = sectors.map((s) => s.slug)
export function generateStaticParams() {
  return PREFIXED_LANGS.flatMap((lang) => SLUGS.map((slug) => ({ lang, slug })))
}

type Props = { params: Promise<{ lang: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params
  return pageMetadata(`secteurs-${slug}`, lang as Lang)
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params
  if (!(PREFIXED_LANGS as readonly string[]).includes(lang) || !SLUGS.includes(slug)) notFound()
  return (
    <>
      <JsonLd data={pageGraph(`secteurs-${slug}`, lang as Lang)} />
      <SectorPage slug={slug as SlugType} />
    </>
  )
}
