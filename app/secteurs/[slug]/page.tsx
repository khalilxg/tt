import type { Metadata } from "next"
import { notFound } from "next/navigation"
import SectorPage from "@/components/pages/sector"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"
import { sectors, type SectorSlug as SlugType } from "@/components/landing/sectors"

export const dynamicParams = false
const SLUGS: readonly string[] = sectors.map((s) => s.slug)
export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return pageMetadata(`secteurs-${slug}`)
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (!SLUGS.includes(slug)) notFound()
  return (
    <>
      <JsonLd data={pageGraph(`secteurs-${slug}`)} />
      <SectorPage slug={slug as SlugType} />
    </>
  )
}
