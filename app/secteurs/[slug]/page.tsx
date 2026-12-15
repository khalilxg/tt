import type { Metadata } from "next"
import { notFound } from "next/navigation"
import SectorPage from "@/components/pages/sector"
import { sectorBySlug, sectors, type SectorSlug } from "@/components/landing/sectors"
import fr from "@/components/landing/i18n/fr"

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }))
}

export const dynamicParams = false

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = fr.sectors.items[slug as SectorSlug]
  if (!item) return {}
  return { title: item.title, description: item.description }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (!(slug in sectorBySlug)) notFound()
  return <SectorPage slug={slug as SectorSlug} />
}
