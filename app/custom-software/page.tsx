import type { Metadata } from "next"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"
import CustomSoftwarePage from "@/components/pages/custom-software"

export const metadata: Metadata = pageMetadata("custom-software")

export default function Page() {
  return (
    <>
      <JsonLd data={pageGraph("custom-software")} />
      <CustomSoftwarePage />
    </>
  )
}
