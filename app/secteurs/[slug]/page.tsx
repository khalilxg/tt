import type { Metadata } from "next"
import { notFound } from "next/navigation"
import SectorPage from "@/components/pages/sector"
import { sectorBySlug, sectors, type SectorSlug } from "@/components/landing/sectors"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }))
}

export const dynamicParams = false

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return pageMetadata(`secteurs-${slug}`)
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (!(slug in sectorBySlug)) notFound()
  return (
    <>
      <JsonLd data={pageGraph(`secteurs-${slug}`)} />
      <SectorPage slug={slug as SectorSlug} />
    </>
  )
}
