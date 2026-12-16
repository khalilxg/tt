import type { Metadata } from "next"
import { notFound } from "next/navigation"
import SolutionPage from "@/components/pages/solution"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"
import { solutionMeta, type SolutionSlug as SlugType } from "@/components/landing/solutions"

export const dynamicParams = false
const SLUGS: readonly string[] = solutionMeta.map((m) => m.slug)
export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return pageMetadata(`solutions-${slug}`)
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (!SLUGS.includes(slug)) notFound()
  return (
    <>
      <JsonLd data={pageGraph(`solutions-${slug}`)} />
      <SolutionPage slug={slug as SlugType} />
    </>
  )
}
