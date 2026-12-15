import type { Metadata } from "next"
import { pageMetadata } from "@/components/landing/seo"
import CaseStudiesPage from "@/components/pages/case-studies"

export const metadata: Metadata = pageMetadata("case-studies")

export default function Page() {
  return <CaseStudiesPage />
}
