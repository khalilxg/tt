import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ArticlePage from "@/components/pages/article"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"
import { articleMeta, type ArticleSlug as SlugType } from "@/components/landing/articles"

export const dynamicParams = false
const SLUGS: readonly string[] = articleMeta.map((a) => a.slug)
export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return pageMetadata(`blog-${slug}`)
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (!SLUGS.includes(slug)) notFound()
  return (
    <>
      <JsonLd data={pageGraph(`blog-${slug}`)} />
      <ArticlePage slug={slug as SlugType} />
    </>
  )
}
