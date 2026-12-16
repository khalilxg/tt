import type { Metadata } from "next"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"
import AISolutionsPage from "@/components/pages/ai-solutions"

export const metadata: Metadata = pageMetadata("ai-solutions")

export default function Page() {
  return (
    <>
      <JsonLd data={pageGraph("ai-solutions")} />
      <AISolutionsPage />
    </>
  )
}
