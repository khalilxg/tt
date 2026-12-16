import type { Metadata } from "next"
import { notFound } from "next/navigation"
import AppCategoryPage from "@/components/pages/app-category"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"
import { appCategories, type AppCategorySlug as SlugType } from "@/components/landing/apps"

export const dynamicParams = false
const SLUGS: readonly string[] = appCategories.map((c) => c.slug)
export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return pageMetadata(`apps-${slug}`)
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (!SLUGS.includes(slug)) notFound()
  return (
    <>
      <JsonLd data={pageGraph(`apps-${slug}`)} />
      <AppCategoryPage slug={slug as SlugType} />
    </>
  )
}
