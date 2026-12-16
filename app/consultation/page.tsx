import type { Metadata } from "next"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"
import ConsultationPage from "@/components/pages/consultation"

export const metadata: Metadata = pageMetadata("consultation")

export default function Page() {
  return (
    <>
      <JsonLd data={pageGraph("consultation")} />
      <ConsultationPage />
    </>
  )
}
