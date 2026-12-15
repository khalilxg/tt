import type { Metadata } from "next"
import { pageMetadata } from "@/components/landing/seo"
import ConsultationPage from "@/components/pages/consultation"

export const metadata: Metadata = pageMetadata("consultation")

export default function Page() {
  return <ConsultationPage />
}
