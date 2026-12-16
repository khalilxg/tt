import type { Metadata } from "next"
import { pageMetadata } from "@/components/landing/seo"
import { JsonLd, pageGraph } from "@/components/landing/structured-data"
import AppsPage from "@/components/pages/apps"

export const metadata: Metadata = pageMetadata("apps")

export default function Page() {
  return (
    <>
      <JsonLd data={pageGraph("apps")} />
      <AppsPage />
    </>
  )
}
