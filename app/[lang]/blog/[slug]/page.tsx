import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ArticlePage from "@/components/pages/article"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"
import { PREFIXED_LANGS, type Lang } from "@/components/landing/i18n/paths"
import { articleMeta, type ArticleSlug as SlugType } from "@/components/landing/articles"

export const dynamicParams = false
const SLUGS: readonly string[] = articleMeta.map((a) => a.slug)
export function generateStaticParams() {
  return PREFIXED_LANGS.flatMap((lang) => SLUGS.map((slug) => ({ lang, slug })))
}

type Props = { params: Promise<{ lang: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params
  return pageMetadata(`blog-${slug}`, lang as Lang)
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params
  if (!(PREFIXED_LANGS as readonly string[]).includes(lang) || !SLUGS.includes(slug)) notFound()
  return (
    <>
      <JsonLd data={pageGraph(`blog-${slug}`, lang as Lang)} />
      <ArticlePage slug={slug as SlugType} />
    </>
  )
}
