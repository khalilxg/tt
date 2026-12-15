import type { Metadata } from "next"
import { notFound } from "next/navigation"
import AppCategoryPage from "@/components/pages/app-category"
import { appCategories, categoryBySlug, type AppCategorySlug } from "@/components/landing/apps"
import fr from "@/components/landing/i18n/fr"

export function generateStaticParams() {
  return appCategories.map((c) => ({ slug: c.slug }))
}

export const dynamicParams = false

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cat = fr.apps.cats[slug as AppCategorySlug]
  if (!cat) return {}
  return {
    title: `${cat.title} · Apps`,
    description: `${cat.description} ${categoryBySlug[slug as AppCategorySlug].apps.map((a) => a.name).join(", ")}.`,
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (!(slug in categoryBySlug)) notFound()
  return <AppCategoryPage slug={slug as AppCategorySlug} />
}
