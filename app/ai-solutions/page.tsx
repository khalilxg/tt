import type { Metadata } from "next"
import { pageMetadata } from "@/components/landing/seo"
import AISolutionsPage from "@/components/pages/ai-solutions"

export const metadata: Metadata = pageMetadata("ai-solutions")

export default function Page() {
  return <AISolutionsPage />
}
