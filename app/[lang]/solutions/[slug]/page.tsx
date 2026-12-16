import type { Metadata } from "next"
import { notFound } from "next/navigation"
import SolutionPage from "@/components/pages/solution"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"
import { PREFIXED_LANGS, type Lang } from "@/components/landing/i18n/paths"
import { solutionMeta, type SolutionSlug as SlugType } from "@/components/landing/solutions"

export const dynamicParams = false
const SLUGS: readonly string[] = solutionMeta.map((m) => m.slug)
export function generateStaticParams() {
  return PREFIXED_LANGS.flatMap((lang) => SLUGS.map((slug) => ({ lang, slug })))
}

type Props = { params: Promise<{ lang: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params
  return pageMetadata(`solutions-${slug}`, lang as Lang)
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params
  if (!(PREFIXED_LANGS as readonly string[]).includes(lang) || !SLUGS.includes(slug)) notFound()
  return (
    <>
      <JsonLd data={pageGraph(`solutions-${slug}`, lang as Lang)} />
      <SolutionPage slug={slug as SlugType} />
    </>
  )
}
