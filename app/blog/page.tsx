import type { Metadata } from "next"
import { pageMetadata } from "@/components/landing/seo"
import BlogPage from "@/components/pages/blog"

export const metadata: Metadata = pageMetadata("blog")

export default function Page() {
  return <BlogPage />
}
