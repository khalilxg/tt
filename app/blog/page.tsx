import type { Metadata } from "next"
import BlogPage from "@/components/pages/blog"

export const metadata: Metadata = {
  title: "Blog & Insights",
  description: "Expertise, tendances et retours d'expérience sur la transformation digitale sécurisée.",
}

export default function Page() {
  return <BlogPage />
}
