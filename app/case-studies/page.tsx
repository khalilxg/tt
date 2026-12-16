import type { Metadata } from "next"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"
import CaseStudiesPage from "@/components/pages/case-studies"

export const metadata: Metadata = pageMetadata("case-studies")

export default function Page() {
  return (
    <>
      <JsonLd data={pageGraph("case-studies")} />
      <CaseStudiesPage />
    </>
  )
}
