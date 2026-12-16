import type { Metadata } from "next"
import { notFound } from "next/navigation"
import AppCategoryPage from "@/components/pages/app-category"
import { appCategories, categoryBySlug, type AppCategorySlug } from "@/components/landing/apps"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"

export function generateStaticParams() {
  return appCategories.map((c) => ({ slug: c.slug }))
}

export const dynamicParams = false

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return pageMetadata(`apps-${slug}`)
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (!(slug in categoryBySlug)) notFound()
  return (
    <>
      <JsonLd data={pageGraph(`apps-${slug}`)} />
      <AppCategoryPage slug={slug as AppCategorySlug} />
    </>
  )
}
