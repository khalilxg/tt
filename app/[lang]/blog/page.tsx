import type { Metadata } from "next"
import { notFound } from "next/navigation"
import BlogPage from "@/components/pages/blog"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"
import { PREFIXED_LANGS, type Lang } from "@/components/landing/i18n/paths"

// English / German version: /{lang}/blog
export const dynamicParams = false
export function generateStaticParams() {
  return PREFIXED_LANGS.map((lang) => ({ lang }))
}

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return pageMetadata("blog", lang as Lang)
}

export default async function Page({ params }: Props) {
  const { lang } = await params
  if (!(PREFIXED_LANGS as readonly string[]).includes(lang)) notFound()
  return (
    <>
      <JsonLd data={pageGraph("blog", lang as Lang)} />
      <BlogPage />
    </>
  )
}
