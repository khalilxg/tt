import type { Metadata } from "next"
import { pageMetadata } from "@/components/landing/seo"
import CloudSolutionsPage from "@/components/pages/cloud-solutions"

export const metadata: Metadata = pageMetadata("cloud-solutions")

export default function Page() {
  return <CloudSolutionsPage />
}
