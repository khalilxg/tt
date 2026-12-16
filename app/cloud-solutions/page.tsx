import type { Metadata } from "next"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"
import CloudSolutionsPage from "@/components/pages/cloud-solutions"

export const metadata: Metadata = pageMetadata("cloud-solutions")

export default function Page() {
  return (
    <>
      <JsonLd data={pageGraph("cloud-solutions")} />
      <CloudSolutionsPage />
    </>
  )
}
